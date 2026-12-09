"""Render the channel's brand pictures.
python3 render_brand.py assets   -> brand/out/{banner_bg.jpg, avatar_bg.png, phone_xray.png, remote_ir.png}
python3 render_brand.py final    -> brand/out/{banner.jpg, profile.png} from banner_local.html / profile_local.html
"""
import base64, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
OUT = HERE / "out"; OUT.mkdir(exist_ok=True)
LAUNCH = {"executable_path": "/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {}

def save_data_url(url, path):
    path.write_bytes(base64.b64decode(url.split(",", 1)[1])); print("wrote", path, path.stat().st_size)

with sync_playwright() as p:
    br = p.chromium.launch(**LAUNCH)
    if sys.argv[1] == "assets":
        pg = br.new_page(viewport={"width": 1080, "height": 1920})
        pg.on("console", lambda m: m.type == "error" and print("console:", m.text))
        pg.goto((HERE / "assets.html").as_uri())
        pg.wait_for_function("window.READY === true", timeout=20000)
        for name, fn in [("banner_bg.jpg", "bannerBg"), ("avatar_bg.png", "avatarBg"), ("phone_xray.png", "phone"), ("remote_ir.png", "remote")]:
            save_data_url(pg.evaluate(f"window.ASSETS.{fn}()"), OUT / name)
    else:
        for page, (w, h), name in [("banner_local.html", (2560, 1440), "banner.jpg"), ("profile_local.html", (800, 800), "profile.png")]:
            pg = br.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            pg.goto((HERE / page).as_uri())
            pg.evaluate("document.fonts.ready")
            pg.wait_for_timeout(600)
            kw = {"type": "jpeg", "quality": 92} if name.endswith(".jpg") else {"type": "png"}
            pg.screenshot(path=str(OUT / name), clip={"x": 0, "y": 0, "width": w, "height": h}, **kw)
            print("wrote", OUT / name, (OUT / name).stat().st_size)
    br.close()
