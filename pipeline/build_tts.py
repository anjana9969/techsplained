"""Voice one Short with Kokoro and build a word-level timeline: python3 build_tts.py <short_id>"""
import json
import re

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

SR = 24000
import sys, os, importlib.util
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SID = sys.argv[1]
SD = f"shorts/{SID}"
_spec = importlib.util.spec_from_file_location("script", f"{SD}/script.py")
_mod = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_mod)
SCRIPT = _mod.SCRIPT
KEYCOL = _mod.KEYCOL
VOICES = getattr(_mod, "VOICES", {"F": ("af_heart", 0.9)})
SPOKEN_SYLLABLES = {"TV": 2, "LED.": 3, "LED": 3, "Morse": 1, "super-fast": 3}
SPOKEN_SYLLABLES.update(getattr(_mod, "SPOKEN_SYLLABLES", {}))
NBEATS = max(s[0] for s in SCRIPT)


def is_emoji(w):
    return any(ord(ch) > 0x2600 for ch in w) and not any(ch.isalpha() for ch in w)


def syllables(word):
    if word in SPOKEN_SYLLABLES:
        return SPOKEN_SYLLABLES[word]
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return 0
    groups = re.findall(r"[aeiouy]+", w)
    n = len(groups)
    if w.endswith("e") and n > 1 and not w.endswith(("le", "ee")):
        n -= 1
    return max(1, n)


def internal_gaps(audio):
    """Centres (s) of silent gaps >= 70 ms inside the clip, with their lengths."""
    frame = int(0.01 * SR)
    n = len(audio) // frame
    rms = np.sqrt(np.mean(audio[: n * frame].reshape(n, frame) ** 2, axis=1) + 1e-12)
    thr = max(rms.max() * 0.06, 1e-4)
    quiet = rms < thr
    gaps, i = [], 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if j - i >= 7 and i > 3 and j < n - 3:
                gaps.append(((i + j) / 2 * 0.01, (j - i) * 0.01, i * 0.01, j * 0.01))
            i = j
        else:
            i += 1
    return gaps


def word_times(caption, audio):
    words = caption.split()
    dur = len(audio) / SR
    weights = [0 if is_emoji(w) else syllables(w) + 0.35 for w in words]
    # punctuation inside the sentence that should line up with audible pauses
    punct_idx = [i for i, w in enumerate(words[:-1]) if re.search(r"[,.?!;:”]$", w) and not is_emoji(w)]
    gaps = internal_gaps(audio)
    anchors = []  # (word index after which a gap happens, gap start, gap end)
    if punct_idx and gaps:
        total = sum(weights)
        cum = np.cumsum(weights)
        used = set()
        for pi in punct_idx:
            expect = cum[pi] / total * dur
            best = None
            for gi, g in enumerate(gaps):
                if gi in used:
                    continue
                d = abs(g[0] - expect)
                if best is None or d < best[0]:
                    best = (d, gi)
            if best and best[0] < 0.9:
                used.add(best[1])
                g = gaps[best[1]]
                anchors.append((pi, g[2], g[3]))
        anchors.sort()
        # keep anchors monotonic in time
        clean, last_t = [], 0.0
        for a in anchors:
            if a[1] > last_t:
                clean.append(a)
                last_t = a[2]
        anchors = clean
    # build segments: [start_word, end_word] with [t0, t1]
    segs, w0, t0 = [], 0, 0.0
    for pi, gs, ge in anchors:
        segs.append((w0, pi, t0, gs))
        w0, t0 = pi + 1, ge
    segs.append((w0, len(words) - 1, t0, dur))
    out = [None] * len(words)
    for a, b, s, e in segs:
        ws = weights[a: b + 1]
        tot = sum(ws) or 1
        t = s
        for k, wgt in enumerate(ws):
            d = (e - s) * wgt / tot
            out[a + k] = [t, t + d]
            t += d
    res = []
    for i, w in enumerate(words):
        s, e = out[i]
        if is_emoji(w) and i > 0:
            s, e = out[i - 1][0], out[i - 1][1]
        res.append({"w": w, "s": s, "e": e})
    return res


def main():
    k = Kokoro("models/kokoro-v1.0.onnx", "models/voices-v1.0.bin")
    clips = []
    for beat, spk, tts, cap, keys in SCRIPT:
        voice, speed = VOICES[spk]
        import hashlib, os
        key = hashlib.md5(f"{voice}|{speed}|{tts}".encode()).hexdigest()[:12]
        cp = f"tts/cache_{key}.npy"
        if os.path.exists(cp):
            a, sr = np.load(cp), SR
        else:
            a, sr = k.create(tts, voice=voice, speed=speed, lang="en-us")
            np.save(cp, a)
        assert sr == SR
        clips.append((beat, spk, a.astype(np.float32), cap, keys))
        print(beat, spk, round(len(a) / SR, 2), tts[:50])

    # level-match the two voices (RMS of voiced frames)
    def voiced_rms(x):
        f = int(0.02 * SR)
        n = len(x) // f
        r = np.sqrt(np.mean(x[: n * f].reshape(n, f) ** 2, axis=1))
        return np.sqrt(np.mean(r[r > r.max() * 0.2] ** 2))

    target = 10 ** (-19 / 20)
    track, sentences = [np.zeros(int(0.12 * SR), np.float32)], []
    t = 0.12
    prev = None
    for idx, (beat, spk, a, cap, keys) in enumerate(clips):
        a = a * (target / max(voiced_rms(a), 1e-6))
        a = np.clip(a, -0.98, 0.98)
        if prev is not None:
            gap = 0.32
            if prev[0] != beat:
                gap += 0.12
            if idx == 1:
                gap = 0.42
            track.append(np.zeros(int(gap * SR), np.float32))
            t += gap
        words = word_times(cap, a)
        for wd in words:
            wd["s"] = round(wd["s"] + t, 3)
            wd["e"] = round(wd["e"] + t, 3)
            wd["key"] = wd["w"] in keys
            wd["col"] = KEYCOL.get(wd["w"], "")
            wd["emoji"] = is_emoji(wd["w"])
        dur = len(a) / SR
        sentences.append({"beat": beat, "speaker": spk, "start": round(t, 3), "end": round(t + dur, 3), "words": words})
        track.append(a)
        t += dur
        prev = (beat, spk)
    tail = 0.4
    track.append(np.zeros(int(tail * SR), np.float32))
    voice = np.concatenate(track)
    total = len(voice) / SR
    sf.write(f"{SD}/voice.wav", voice, SR)

    beats = []
    for b in range(1, NBEATS + 1):
        ss = [s for s in sentences if s["beat"] == b]
        beats.append({"id": b, "start": ss[0]["start"], "end": ss[-1]["end"]})
    # scene boundaries: each scene starts 0.15 s before its first line, first scene at 0
    for i, b in enumerate(beats):
        b["scene_start"] = 0.0 if i == 0 else round(b["start"] - 0.12, 3)
    for i, b in enumerate(beats):
        b["scene_end"] = round(beats[i + 1]["scene_start"], 3) if i < len(beats) - 1 else round(total, 3)

    # caption pages: break at punctuation; long clauses split into balanced chunks of 3-5 words
    WEAK = {"a", "an", "the", "of", "to", "and", "on", "in", "at", "my", "your", "its", "our", "with", "i"}
    pages = []
    for si, s in enumerate(sentences):
        ws = s["words"]
        clauses, cur = [], []
        for wi, wd in enumerate(ws):
            cur.append(wi)
            nxt_is_emoji = wi + 1 < len(ws) and ws[wi + 1]["emoji"]
            if (re.search(r"[,.?!”;]$", wd["w"]) and not nxt_is_emoji) or wi == len(ws) - 1:
                clauses.append(cur)
                cur = []
        for cl in clauses:
            real = [wi for wi in cl if not ws[wi]["emoji"]]
            n = len(real)
            if n <= 3:
                chunks = [cl]
            else:
                k = -(-n // 3)
                sizes = [n // k + (1 if i < n % k else 0) for i in range(k)]
                chunks, pos = [], 0
                for sz in sizes:
                    take = real[pos: pos + sz]
                    pos += sz
                    chunks.append(take)
                # move dangling weak words to the next chunk
                for ci in range(len(chunks) - 1):
                    while len(chunks[ci]) > 2 and ws[chunks[ci][-1]]["w"].lower() in WEAK:
                        chunks[ci + 1].insert(0, chunks[ci].pop())
                # re-attach emoji to the chunk holding the word before it
                for wi in cl:
                    if ws[wi]["emoji"]:
                        for ch in chunks:
                            if wi - 1 in ch:
                                ch.insert(ch.index(wi - 1) + 1, wi)
            for ch in chunks:
                pages.append({"sent": si, "words": ch})
    for i, p in enumerate(pages):
        s = sentences[p["sent"]]
        p["start"] = s["words"][p["words"][0]]["s"]
        last_end = s["words"][p["words"][-1]]["e"]
        nxt = pages[i + 1] if i + 1 < len(pages) else None
        if nxt and nxt["sent"] == p["sent"]:
            p["end"] = sentences[nxt["sent"]]["words"][nxt["words"][0]]["s"]
        else:
            p["end"] = round(last_end + 0.35, 3)

    def first_word_time(beat, word):
        for s in sentences:
            if s["beat"] != beat:
                continue
            for wd in s["words"]:
                if wd["w"].strip(".,!?“”").lower() == word.lower():
                    return wd["s"]
        raise KeyError((beat, word))

    events = {}
    tl = {"duration": round(total, 3), "fps": 30, "beats": beats, "sentences": sentences, "pages": pages, "events": events}
    with open(f"{SD}/timeline.json", "w") as f:
        json.dump(tl, f, ensure_ascii=False, indent=1)
    with open(f"{SD}/timeline.js", "w") as f:
        f.write("window.TL = " + json.dumps(tl, ensure_ascii=False) + ";\n")
    print("total", round(total, 2), "s;", len(pages), "caption pages")
    for b in beats:
        print(b)


if __name__ == "__main__":
    main()
