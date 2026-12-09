"""Write the channel banner and profile picture twice from one markup:
- canvas/project/*.dc.html for the Design canvas (Google Fonts, uploaded pictures)
- banner_local.html / profile_local.html for render_brand.py (local fonts and pictures), which makes the PNG/JPG for YouTube.
"""
import json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BLOB = {"BG": "/_blob/fa53ddb17ca8a17f179ad1a228b0e374", "AVBG": "/_blob/6539a7a504a4e76eb15ffa7d49a9a91b",
        "PHONE": "/_blob/01f6244210453b1132b6dea96d4fc17f", "REMOTE": "/_blob/c027546d17a9b4f9d1ccf00a9d848d97"}
LOCAL = {"BG": "out/banner_bg.jpg", "AVBG": "out/avatar_bg.png", "PHONE": "out/phone_xray.png", "REMOTE": "out/remote_ir.png"}

BANNER = """<div style="position: relative; width: 2560px; height: 1440px; overflow: hidden; background: #12062A; font-family: 'Montserrat', sans-serif">
<img src="{BG}" alt="" style="position: absolute; left: 0; top: 0; width: 2560px; height: 1440px">
<img src="{PHONE}" alt="X-ray view of a phone with its sensor chips glowing" style="position: absolute; left: 20px; top: 342px; width: 560px; height: 809px">
<img src="{REMOTE}" alt="TV remote sending a beam of infrared light" style="position: absolute; left: 1849px; top: 270px; width: 667px; height: 1000px">
<div style="position: absolute; left: 507px; top: 508px; width: 1546px; height: 423px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; text-align: center">
<h1 style="margin: 0; font-size: 168px; line-height: 1; font-weight: 900; letter-spacing: 2px; color: #FFFFFF; text-shadow: 0 8px 0 rgba(10,6,24,0.65), 0 0 48px rgba(62,231,255,0.35)"><span style="color: #3EE7FF">TECH</span>SPLAINED</h1>
<p style="margin: 0; font-size: 48px; line-height: 1.15; font-weight: 800; color: #FFD93D; text-shadow: 0 4px 0 rgba(10,6,24,0.6)">The hidden tech inside everyday things, explained</p>
<p style="margin: 6px 0 0; padding: 12px 30px; border: 3px solid rgba(62,231,255,0.8); border-radius: 999px; background: rgba(6,10,30,0.55); font-family: 'IBM Plex Mono', monospace; font-weight: 600; font-size: 30px; line-height: 1.3; letter-spacing: 3px; color: #E8F6FF">NEW SHORTS EVERY DAY · LONG VIDEOS EVERY OTHER DAY</p>
</div>
</div>"""

# magnifying glass over a glowing chip with a T: lens centre (370, 360), handle to the bottom right
TRACES = [((370, 450), (370, 520), (330, 560)), ((280, 330), (215, 330), (190, 300)), ((280, 395), (230, 395), (205, 430)),
          ((460, 320), (520, 320), (545, 290)), ((460, 400), (525, 400)), ((340, 270), (340, 215), (300, 185)), ((410, 270), (410, 200))]
def svg_traces():
    out = []
    for i, pts in enumerate(TRACES):
        col = "#FFD678" if i % 3 == 0 else "#3EE7FF"
        out.append(f'<polyline points="{" ".join(f"{x},{y}" for x, y in pts)}" fill="none" stroke="{col}" stroke-opacity="0.75" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></polyline>')
        x, y = pts[-1]
        out.append(f'<circle cx="{x}" cy="{y}" r="11" fill="{col}" fill-opacity="0.9"></circle>')
    return "\n".join(out)
def svg_pins():
    out = []
    for k in range(4):
        p = 300 + k * 40
        out += [f'<rect x="{p - 7}" y="248" width="14" height="22" rx="3" fill="#C8D2E6"></rect>', f'<rect x="{p - 7}" y="450" width="14" height="22" rx="3" fill="#C8D2E6"></rect>',
                f'<rect x="258" y="{p - 10 + 0}" width="22" height="14" rx="3" fill="#C8D2E6"></rect>', f'<rect x="460" y="{p - 10}" width="22" height="14" rx="3" fill="#C8D2E6"></rect>']
    return "\n".join(out)

PROFILE = """<div style="position: relative; width: 800px; height: 800px; overflow: hidden; background: #160830">
<img src="{AVBG}" alt="" style="position: absolute; left: 0; top: 0; width: 800px; height: 800px">
<svg width="800" height="800" viewBox="0 0 800 800" style="position: absolute; left: 0; top: 0" role="img" aria-label="Techsplained logo: a magnifying glass over a glowing chip marked T">
<defs>
<clipPath id="ts-lens"><circle cx="370" cy="360" r="196"></circle></clipPath>
<radialGradient id="ts-lens-fill" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stop-color="#1A2A6E"></stop><stop offset="1" stop-color="#060A1C"></stop></radialGradient>
<radialGradient id="ts-chip-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#3EE7FF" stop-opacity="0.55"></stop><stop offset="1" stop-color="#3EE7FF" stop-opacity="0"></stop></radialGradient>
<linearGradient id="ts-handle" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A5268"></stop><stop offset="1" stop-color="#171A24"></stop></linearGradient>
</defs>
<line x1="505" y1="495" x2="628" y2="618" stroke="#0A0A12" stroke-opacity="0.45" stroke-width="92" stroke-linecap="round"></line>
<line x1="500" y1="490" x2="624" y2="614" stroke="url(#ts-handle)" stroke-width="80" stroke-linecap="round"></line>
<line x1="488" y1="478" x2="538" y2="528" stroke="#FFD93D" stroke-width="86" stroke-linecap="butt"></line>
<circle cx="370" cy="360" r="196" fill="url(#ts-lens-fill)"></circle>
<g clip-path="url(#ts-lens)">
<circle cx="370" cy="360" r="190" fill="url(#ts-chip-glow)"></circle>
{TRACES}
</g>
{PINS}
<rect x="280" y="270" width="180" height="180" rx="26" fill="#0B0E14" stroke="#3EE7FF" stroke-width="9"></rect>
<text x="370" y="366" text-anchor="middle" dominant-baseline="middle" font-family="Montserrat, sans-serif" font-weight="900" font-size="150" fill="#FFFFFF">T</text>
<circle cx="370" cy="360" r="214" fill="none" stroke="#FFD93D" stroke-width="40"></circle>
<path d="M 222 262 A 178 178 0 0 1 300 196" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="14" stroke-linecap="round"></path>
<circle cx="370" cy="360" r="234" fill="none" stroke="#0A0A12" stroke-opacity="0.35" stroke-width="4"></circle>
</svg>
</div>"""

FONTS_LINK = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&amp;family=IBM+Plex+Mono:wght@600&amp;display=swap">'
FONTS_LOCAL = """<style>
@font-face { font-family: "Montserrat"; src: url("../fonts/Montserrat.ttf"); font-weight: 100 900; }
@font-face { font-family: "IBM Plex Mono"; src: url("../fonts/PlexMono-600.woff2"); font-weight: 600; }
body { margin: 0; }
</style>"""

def fill(tpl, urls):
    s = tpl.replace("{TRACES}", svg_traces()).replace("{PINS}", svg_pins())
    for k, v in urls.items():
        s = s.replace("{" + k + "}", v)
    return s

def dc(title, body, w, h):
    props = json.dumps({"$preview": {"width": w, "height": h}})
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS_LINK}
<style>
body{{margin:0}}
a{{color:#3EE7FF}}a:hover{{color:#FFD93D}}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{props}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
"""

def local(title, body):
    return f"<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><title>{title}</title>\n{FONTS_LOCAL}\n</head><body>\n{body}\n</body></html>\n"

if __name__ == "__main__":
    proj = HERE / "canvas" / "project"; proj.mkdir(parents=True, exist_ok=True)
    (proj / "Main.dc.html").write_text(dc("Techsplained channel banner", fill(BANNER, BLOB), 2560, 1440))
    (proj / "ProfilePicture.dc.html").write_text(dc("Techsplained profile picture", fill(PROFILE, BLOB), 800, 800))
    (HERE / "banner_local.html").write_text(local("Techsplained channel banner", fill(BANNER, LOCAL)))
    (HERE / "profile_local.html").write_text(local("Techsplained profile picture", fill(PROFILE, LOCAL)))
    canvas = {"v": 3, "createdOnFiles": {"v": 1, "at": sys.argv[1] if len(sys.argv) > 1 else "2026-12-09T17:10:00Z"},
              "title": "Techsplained channel banner and profile picture", "launch": {"view": "canvas"}, "pages": [],
              "boards": {
                  "Main.dc.html": {"x": 0, "y": 0, "w": 2560, "h": 1440, "title": "Channel banner (2560 × 1440)",
                                   "guides": [{"kind": "columns", "count": 1, "size": 1546, "align": "center", "color": "rgba(255,217,61,0.35)"},
                                              {"kind": "rows", "count": 1, "size": 423, "align": "center", "color": "rgba(255,217,61,0.35)"}]},
                  "ProfilePicture.dc.html": {"x": 2640, "y": 0, "w": 800, "h": 800, "title": "Profile picture (800 × 800)", "radius": 400}},
              "order": ["Main.dc.html", "ProfilePicture.dc.html"],
              "notes": {"safe": {"x": 0, "y": 1560, "w": 900, "text": "The yellow guides mark the middle 1546 × 423 strip of the banner. Phones show only that strip, computers show that strip across the full width, and TVs show the whole picture. All the words stay inside it."}},
              "designSystems": []}
    (proj / "canvas.json").write_text(json.dumps(canvas, ensure_ascii=False, indent=1))
    print("written:", [p.name for p in proj.iterdir()])
