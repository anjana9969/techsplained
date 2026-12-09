MUSIC = "D"
ARP = [0, 1, 2, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "sensor") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "gps") - 0.05, -14, 0, {}))
    a(("whoosh", B[1]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    a(("blip", wt(2, "dot") - 0.02, -16, 0, {"f": 1568.0, "d": 0.1}))
    a(("pop", wt(2, "nowhere") - 0.05, -15, 0.4, {}))
    a(("whoosh", B[2]["scene_start"] - 0.1, -16, -0.3, {"d": 0.6}))
    a(("riser", wt(3, "kilometres") - 0.4, -20, 0, {"d": 0.5}))
    for i in range(6):
        a(("blip", wt(3, "satellites") + i * 0.16, -23, -0.6 + i * 0.24, {"f": 2200 + 120 * i, "d": 0.04}))
    a(("whoosh", B[3]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    for i in range(6):
        a(("blip", wt(4, "clocks") + i * 0.5, -24, 0, {"f": 2600, "d": 0.03}))
    a(("chime", wt(4, "time") - 0.05, -16, 0, {}))
    a(("whoosh", B[4]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    a(("blip", wt(5, "listens") - 0.02, -17, -0.3, {"f": 1800, "d": 0.08}))
    a(("blip", wt(5, "later") - 0.02, -17, 0.3, {"f": 1200, "d": 0.08}))
    a(("whoosh", B[5]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    for i in range(4):
        a(("pop", wt(6, "4") + 0.12 + i * 0.22, -17, -0.45 + 0.3 * i, {}))
    a(("ding", wt(6, "dot") - 0.05, -16, 0, {"f": 2093.0, "d": 0.8}))
    a(("whoosh", B[6]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    a(("boom", wt(7, "twist:") - 0.03, -11, 0, {}))
    a(("buzzer", wt(7, "never") - 0.05, -19, 0.3, {}))
    a(("whoosh", B[7]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    a(("glitch", wt(8, "fast") - 0.05, -18, 0, {}))
    a(("boom", wt(8, "38") + 0.1, -13, 0, {}))
    a(("whoosh", wt(8, "drift") - 0.1, -17, 0.5, {"d": 0.8}))
    a(("boom", wt(8, "10") + 0.05, -12, 0, {}))
    return c
