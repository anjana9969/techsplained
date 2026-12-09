MUSIC = "C"
ARP = [0, 2, 3, 1]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "sensors") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "compass") - 0.05, -14, -0.3, {}))
    a(("pop", wt(1, "pressure") - 0.05, -14, 0.3, {}))
    a(("whoosh", B[1]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    a(("whoosh", wt(2, "turns") - 0.2, -19, -0.4, {"d": 0.4}))
    a(("ding", wt(2, "facing") - 0.05, -17, 0, {"f": 1760.0, "d": 0.6}))
    a(("whoosh", B[2]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    a(("boom", wt(3, "magnet") - 0.05, -13, 0, {}))
    a(("buzzer", wt(3, "weak") - 0.05, -20, 0.3, {}))
    a(("pop", wt(3, "fridge") - 0.05, -14, 0.4, {}))
    a(("boom", wt(3, "100") + 0.1, -13, 0, {}))
    a(("whoosh", B[3]["scene_start"] - 0.1, -17, 0.3, {"d": 0.5}))
    for i in range(3):
        a(("blip", wt(4, "three") + i * 0.18, -20, -0.4 + i * 0.4, {"f": 1400 + 300 * i, "d": 0.06}))
    a(("chime", wt(4, "north") - 0.05, -15, 0, {}))
    a(("whoosh", B[4]["scene_start"] - 0.1, -16, -0.3, {"d": 0.5}))
    a(("whoosh", wt(5, "figure") - 0.2, -19, -0.5, {"d": 0.6}))
    a(("whoosh_rev", wt(5, "8") + 0.3, -19, 0.5, {"d": 0.5}))
    a(("sparkle", wt(5, "tuning"), -18, 0, {"d": 0.8, "count": 8, "seed": 19}))
    a(("whoosh", B[5]["scene_start"] - 0.1, -16, 0.3, {"d": 0.5}))
    a(("boom", wt(6, "weight") - 0.05, -13, 0, {}))
    a(("riser", wt(6, "higher") - 0.3, -19, 0, {"d": 0.8}))
    a(("whoosh", B[6]["scene_start"] - 0.1, -17, -0.3, {"d": 0.5}))
    a(("pop", wt(7, "membrane") - 0.05, -15, 0, {}))
    a(("boom", wt(7, "drum") - 0.05, -14, 0, {}))
    a(("whoosh", B[7]["scene_start"] - 0.1, -16, 0.3, {"d": 0.5}))
    a(("ding", wt(8, "centimetres") - 0.05, -17, 0.3, {"f": 2093.0, "d": 0.7}))
    for i in range(4):
        a(("pop", wt(8, "climb") + i * 0.28, -20, -0.3 + 0.2 * i, {}))
    a(("chime", wt(8, "floor") - 0.05, -16, 0, {}))
    return c
