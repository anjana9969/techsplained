"""Music bed + sound effects + voice for one Short: python3 mix_short.py <short_id>
Writes shorts/<id>/mix_pre.wav (48 kHz stereo, before loudness normalisation)."""
import importlib.util
import json
import sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

sys.path.insert(0, "kit")
import sfxlib as fx  # noqa: E402
from sfxlib import SR, db, place, lp, saw, env_ar, pluck, midi  # noqa: E402

SID = sys.argv[1]
SD = f"shorts/{SID}"
TL = json.load(open(f"{SD}/timeline.json"))
_spec = importlib.util.spec_from_file_location("cues", f"{SD}/sfx.py")
CUE = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(CUE)

voice24, _ = sf.read(f"{SD}/voice.wav", dtype="float32")
voice = resample_poly(voice24, 2, 1).astype(np.float32)
N = len(voice)
T = N / SR


def wt(beat, word, nth=0):
    n = 0
    for s in TL["sentences"]:
        if s["beat"] != beat:
            continue
        for w in s["words"]:
            if w["w"].strip(".,!?“”").lower() == word.lower():
                if n == nth:
                    return w["s"]
                n += 1
    raise KeyError((beat, word))


# ---------------- music ----------------
STYLES = {
    "A": (110, [(45, [57, 60, 64, 69]), (41, [57, 60, 65, 69]), (48, [55, 60, 64, 67]), (43, [55, 59, 62, 67])]),   # Am F C G
    "B": (104, [(48, [55, 60, 64, 67]), (43, [55, 59, 62, 67]), (45, [57, 60, 64, 69]), (41, [57, 60, 65, 69])]),   # C G Am F
    "C": (116, [(50, [57, 62, 65, 69]), (46, [58, 62, 65, 70]), (41, [57, 60, 65, 69]), (48, [55, 60, 64, 67])]),   # Dm Bb F C
    "D": (100, [(40, [55, 59, 64, 67]), (48, [55, 60, 64, 67]), (43, [55, 59, 62, 67]), (50, [57, 62, 66, 69])]),   # Em C G D
}
BPM, chords = STYLES[getattr(CUE, "MUSIC", "A")]
beat = 60 / BPM
rng = np.random.default_rng(abs(hash(SID)) % 2**32)
music = np.zeros((N + SR, 2), np.float32)
K, CL, HC, HO = fx.kick(), fx.clap(), fx.hat(), fx.hat(True)
nbeats = int(T / beat) + 2
arp = getattr(CUE, "ARP", [0, 1, 2, 3])
for b in range(nbeats):
    t0 = b * beat
    root, tones = chords[(b // 4) % 4]
    place(music, K, t0, -6)
    if b % 4 in (1, 3):
        place(music, CL, t0, -13)
    place(music, HC, t0 + beat / 2, -21, pan=0.25)
    if b % 2 == 1:
        place(music, HO, t0 + beat * 0.75, -26, pan=-0.25)
    for k8 in range(2):
        n = int(beat / 2 * SR)
        f = midi(root - 12 + (12 if k8 else 0))
        place(music, lp(saw(f, n) * env_ar(n, 0.005, 0.05), 420) * 0.9, t0 + k8 * beat / 2, -11)
    for k16 in range(4):
        note = tones[arp[(b * 4 + k16) % len(arp)] % len(tones)] + (12 if (b + k16) % 8 == 0 else 0)
        place(music, pluck(midi(note)), t0 + k16 * beat / 4, -22, pan=(-0.4 if k16 % 2 else 0.4))
music = music[:N]
pump = np.ones(N, np.float32)
for b in range(nbeats):
    s0 = int(b * beat * SR)
    n = int(0.22 * SR)
    seg = 1 - 0.45 * np.exp(-np.arange(n) / SR / 0.07)
    m = max(0, min(n, N - s0))
    pump[s0: s0 + m] = np.minimum(pump[s0: s0 + m], seg[:m])
frame = int(0.02 * SR)
nf = N // frame + 1
padv = np.pad(voice, (0, nf * frame - N))
rms = np.sqrt(np.mean(padv.reshape(nf, frame) ** 2, axis=1))
act = (rms > db(-42)).astype(np.float32)
sm = np.zeros_like(act)
for i in range(nf):
    p = sm[i - 1] if i else 0
    sm[i] = p + (0.4 if act[i] > p else 0.05) * (act[i] - p)
duck = np.repeat(1 - (1 - db(-7)) * sm, frame)[:N]
music *= (pump * duck)[:, None]
music /= np.sqrt(np.mean(music ** 2)) + 1e-9
music *= db(-25)

# ---------------- effects ----------------
sfx = np.zeros((N, 2), np.float32)
W_ = fx.whoosh()
cuts = [b["scene_start"] for b in TL["beats"][1:]] + [wt(b_, w_, n_) + off for (b_, w_, n_, off) in getattr(CUE, "CUTS", [])]
for c in cuts:
    place(sfx, W_, c - 0.32, -15)
SYN = {"boom": fx.boom, "pop": fx.pop, "ding": fx.ding, "chime": fx.chime, "buzzer": fx.buzzer, "glitch": fx.glitch,
       "shutter": fx.shutter, "sparkle": fx.sparkle, "blip": fx.blip, "riser": fx.riser, "whoosh": fx.whoosh,
       "whoosh_rev": lambda d=0.35: fx.whoosh(d)[::-1].copy()}
_cache = {}
for name, t, gain, pan, kw in CUE.cues(wt, TL):
    key = (name, tuple(sorted(kw.items())))
    if key not in _cache:
        _cache[key] = SYN[name](**kw)
    place(sfx, _cache[key], t, gain, pan=pan)

# like + subscribe (same for every Short)
cb = getattr(CUE, "CTA_BEAT", None)
if cb:
    tLk, tSb = wt(cb, "like"), wt(cb, "subscribe")
    place(sfx, fx.pop(), tLk - 0.2, -13)
    place(sfx, fx.blip(2600, 0.03), tLk + 0.18, -13)
    place(sfx, fx.sparkle(0.8, 8, 13), tLk + 0.25, -18)
    place(sfx, fx.pop(), tLk + 0.15, -16, pan=0.2)
    place(sfx, fx.blip(2600, 0.03), tSb + 0.3, -13)
    place(sfx, fx.chime(), tSb + 0.38, -14)
    for i in range(6):
        place(sfx, fx.ding(1760 if i % 2 == 0 else 2217, 0.5), tSb + 0.5 + i * 0.09, -24, pan=0.4)
    place(sfx, fx.sparkle(1.2, 12, 14), tSb + 0.42, -17)
    place(sfx, fx.pop(), wt(cb, "hidden") - 0.1, -15)

mix = np.repeat(voice[:, None], 2, axis=1) + music + sfx
peak = float(np.max(np.abs(mix)))
if peak > 1.0:
    mix = np.tanh(mix)
sf.write(f"{SD}/mix_pre.wav", mix.astype(np.float32), SR, subtype="FLOAT")
print("mix", round(T, 2), "s; pre-peak", round(peak, 3), "; style", getattr(CUE, "MUSIC", "A"))
