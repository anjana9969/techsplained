MUSIC = "A"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "phone") - 0.05, -12, 0, {}))
    for k, w in enumerate(["feel", "see", "hear", "north"]):
        a(("pop", wt(1, w) - 0.05, -14, -0.45 + 0.3 * k, {}))
    a(("whoosh", B[1]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    a(("ding", wt(2, "senses") - 0.05, -17, 0, {"f": 1760.0, "d": 0.6}))
    a(("whoosh", B[2]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    for i in range(7):
        a(("blip", wt(3, "team") + i * 0.32, -22, -0.6 + i * 0.2, {"f": 1300 + 140 * i, "d": 0.05}))
    a(("sparkle", wt(3, "rice"), -18, 0.3, {"d": 0.8, "count": 8, "seed": 7}))
    a(("whoosh", B[3]["scene_start"] - 0.1, -16, 0.4, {"d": 0.5}))
    a(("whoosh_rev", wt(4, "open") - 0.3, -15, 0.5, {"d": 0.6}))
    a(("chime", wt(4, "meet") - 0.05, -15, 0, {}))
    a(("riser", B[4]["scene_start"] - 0.5, -20, 0, {"d": 0.5}))
    a(("boom", wt(5, "sensor") - 0.03, -11, 0, {}))
    a(("pop", wt(5, "motion") - 0.05, -14, 0, {}))
    return c
