MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = 2
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("whoosh", 0.0, -17, 0.3, {"d": 0.5}))
    for k, w in enumerate(["motion", "proximity", "light", "compass", "pressure", "gps", "face"]):
        a(("pop", wt(1, w) - 0.05, -16, -0.6 + 0.2 * k, {}))
    a(("boom", wt(1, "7") + 0.05, -12, 0, {}))
    a(("sparkle", wt(1, "pocket"), -18, 0, {"d": 0.9, "count": 10, "seed": 23}))
    a(("whoosh", B[2]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    a(("chime", wt(3, "comments") - 0.05, -15, 0, {}))
    return c
