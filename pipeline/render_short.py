"""Render one Short's frames to per-scene H.264 files and join them: python3 render_short.py <id> <outdir>"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
from pathlib import Path
BASE = Path(__file__).resolve().parent
os_chrome = __import__("os").environ.get("CHROME_PATH", "/usr/bin/google-chrome")
LAUNCH = {"executable_path": os_chrome} if __import__("os").path.exists(os_chrome) else {}

import os
os.chdir(Path(__file__).resolve().parent)
SID = sys.argv[1]
SD = f"shorts/{SID}"
RD = sys.argv[2]
TL = json.load(open(f"{SD}/timeline.json"))
FPS = 30
total_frames = int(round(TL["duration"] * FPS))
scenes = TL["beats"]
os.makedirs(RD, exist_ok=True)
only = set(int(x) for x in sys.argv[3].split(",")) if len(sys.argv) > 3 and sys.argv[3] not in ("", "all") else None
QUERY = ("?" + sys.argv[4]) if len(sys.argv) > 4 else ""
with sync_playwright() as p:
    br = p.chromium.launch(args=["--no-sandbox", "--disable-gpu"], **LAUNCH)
    pg = br.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto((BASE / SD / "index.html").as_uri() + QUERY)
    pg.wait_for_function("window.READY === true", timeout=30000)
    pg.wait_for_timeout(300)
    for i, b in enumerate(scenes):
        if only is not None and i not in only:
            continue
        f0 = int(round(b["scene_start"] * FPS))
        f1 = total_frames if i == len(scenes) - 1 else int(round(b["scene_end"] * FPS))
        d = f"{RD}/s{i:02d}"
        os.makedirs(d, exist_ok=True)
        t0 = time.time()
        for k, f in enumerate(range(f0, f1)):
            pg.evaluate(f"render({f / FPS})")
            pg.screenshot(path=f"{d}/{k:05d}.jpg", type="jpeg", quality=92)
        tmp = f"{RD}/scene_{i:02d}.tmp.mp4"
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(FPS), "-i", f"{d}/%05d.jpg",
                            "-c:v", "libx264", "-crf", "22", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp])
        if r.returncode == 0:
            os.replace(tmp, f"{RD}/scene_{i:02d}.mp4")
        print(f"scene {i+1}: {f1-f0} frames in {time.time()-t0:.1f}s", flush=True)
    br.close()
    if errs:
        print("PAGE ERRORS:", errs[:5])
with open(f"{RD}/list.txt", "w") as fh:
    for i in range(len(scenes)):
        if only is None or i in only:
            fh.write(f"file 'scene_{i:02d}.mp4'\n")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{RD}/list.txt", "-c", "copy", f"{RD}/video_noaudio.mp4"], check=True)
print("done", flush=True)
