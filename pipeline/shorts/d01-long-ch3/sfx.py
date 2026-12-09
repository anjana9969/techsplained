MUSIC = "A"
ARP = [0, 1, 3, 2]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "sensor") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "light") - 0.05, -14, 0, {}))
    a(("whoosh", B[1]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    a(("riser", wt(2, "brighter") - 0.5, -19, 0, {"d": 0.5}))
    a(("sparkle", wt(2, "brighter"), -18, 0.3, {"d": 0.8, "count": 8, "seed": 13}))
    a(("whoosh_rev", wt(2, "dims") - 0.3, -16, -0.3, {"d": 0.45}))
    a(("whoosh", B[2]["scene_start"] - 0.1, -17, -0.3, {"d": 0.5}))
    a(("pop", wt(3, "top") - 0.05, -15, 0, {}))
    a(("ding", wt(3, "sensor") - 0.05, -18, 0.3, {"f": 1760.0, "d": 0.6}))
    a(("whoosh", B[3]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    for i in range(8):
        a(("blip", wt(4, "electric") + i * 0.12, -25, -0.5 + i * 0.12, {"f": 900 + 160 * i, "d": 0.04}))
    a(("riser", wt(4, "more") - 0.2, -19, 0, {"d": 0.7}))
    a(("whoosh", B[4]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    a(("boom", wt(5, "100") + 0.1, -12, 0, {}))
    a(("chime", wt(5, "up") - 0.05, -16, 0, {}))
    a(("whoosh", B[5]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    a(("pop", wt(6, "eyes") - 0.05, -15, -0.3, {}))
    a(("ding", wt(6, "battery") - 0.05, -18, 0.3, {"f": 2093.0, "d": 0.7}))
    return c
