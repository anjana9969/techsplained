"""Join chapters into one long video.

    python3 compile_long.py <spec.json> <out.mp4>

spec.json:
{
  "segments": [
    {"project": "d01-long-intro", "chapter": "Intro"},   # a whole project (rendered without progress bar)
    {"project": "d1s2", "beats": [1, 10]},               # beats 1..10 of an existing Short (skips its CTA and closer)
    {"project": "d01-long-ch2"},
    ...
    {"project": "d01-long-outro"}
  ]
}
Each project lives in pipeline/shorts/<project>/ (script.py, scenes.js, sfx.py, index.html).
"chapter" (optional) names the segment in the YouTube chapter list written to <out>.chapters.txt
(YouTube needs the first chapter at 0:00, at least 3 chapters, each at least 10 seconds).
The script renders each segment (no progress bar), cuts its audio from the project's mix,
fades the music out at the cut, joins everything and normalises loudness to -14 LUFS.
"""
import json
import os
import subprocess
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
os.chdir(BASE)
spec_path, out = sys.argv[1], os.path.abspath(sys.argv[2])
spec = json.load(open(spec_path))
work = os.path.join(BASE, "build_long", os.path.splitext(os.path.basename(out))[0])
os.makedirs(work, exist_ok=True)


def run(cmd):
    print("+", " ".join(cmd[:6]), "...", flush=True)
    subprocess.run(cmd, check=True)


seg_files = []
chapters, t_acc = [], 0.0
for k, seg in enumerate(spec["segments"]):
    pid = seg["project"]
    sd = f"shorts/{pid}"
    if not os.path.exists(f"{sd}/timeline.json"):
        run([sys.executable, "build_tts.py", pid])
    if not os.path.exists(f"{sd}/mix_pre.wav"):
        run([sys.executable, "mix_short.py", pid])
    tl = json.load(open(f"{sd}/timeline.json"))
    beats = tl["beats"]
    b0, b1 = seg.get("beats", [1, len(beats)])
    idxs = list(range(b0 - 1, b1))
    rd = os.path.join(work, f"r{k:02d}_{pid}")
    run([sys.executable, "render_short.py", pid, rd, ",".join(map(str, idxs)), "noprogress=1"])
    t0 = beats[b0 - 1]["scene_start"]
    t1 = beats[b1 - 1]["scene_end"] if b1 < len(beats) else tl["duration"]
    dur = t1 - t0
    seg_out = os.path.join(work, f"seg_{k:02d}.mp4")
    fade = max(0.0, dur - 0.45)
    run(["ffmpeg", "-v", "error", "-y", "-i", f"{rd}/video_noaudio.mp4", "-ss", f"{t0:.3f}", "-t", f"{dur:.3f}", "-i", f"{sd}/mix_pre.wav",
         "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f"afade=t=out:st={fade:.3f}:d=0.45", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-shortest", seg_out])
    seg_files.append(seg_out)
    if seg.get("chapter"):
        chapters.append((t_acc, seg["chapter"]))
    t_acc += dur

lst = os.path.join(work, "list.txt")
with open(lst, "w") as fh:
    for f in seg_files:
        fh.write(f"file '{f}'\n")
joined = os.path.join(work, "joined.mp4")
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined])
run(["ffmpeg", "-v", "error", "-y", "-i", joined, "-map", "0:v", "-map", "0:a", "-c:v", "copy",
     "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", out + ".tmp.mp4"])
os.replace(out + ".tmp.mp4", out)
print("wrote", out)
if chapters:
    lines = [f"{int(t // 60)}:{int(t % 60):02d} {title}" for t, title in chapters]
    cpath = os.path.splitext(out)[0] + ".chapters.txt"
    open(cpath, "w").write("\n".join(lines) + "\n")
    print("chapters:\n" + "\n".join(lines))
