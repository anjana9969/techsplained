import sys, time
from playwright.sync_api import sync_playwright
from pathlib import Path
BASE = Path(__file__).resolve().parent
os_chrome = __import__("os").environ.get("CHROME_PATH", "/usr/bin/google-chrome")
LAUNCH = {"executable_path": os_chrome} if __import__("os").path.exists(os_chrome) else {}
sid = sys.argv[1]
times = [float(x) for x in sys.argv[2].split(",")]
out = sys.argv[3]
with sync_playwright() as p:
    br = p.chromium.launch(args=["--no-sandbox", "--disable-gpu"], **LAUNCH)
    pg = br.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto((BASE / "shorts" / sid / "index.html").as_uri())
    pg.wait_for_function("window.READY === true", timeout=20000)
    t0 = time.time()
    for i, t in enumerate(times):
        pg.evaluate(f"render({t})")
        pg.screenshot(path=f"{out}_{i:02d}.jpg", type="jpeg", quality=85)
    print("errors:", errs[:8], "avg s/frame", round((time.time() - t0) / len(times), 3))
    br.close()
