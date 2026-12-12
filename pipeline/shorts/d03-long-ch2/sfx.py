MUSIC = "D"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "water") - 0.05, -14, 0, {}))
    a(("whoosh", wt(2, "cousin") - 0.3, -18, -0.3, {"d": 0.5}))
    a(("sparkle", wt(2, "light:"), -19, 0.3, {"d": 0.9, "count": 9, "seed": 51}))
    a(("pop", wt(2, "invisible") - 0.05, -15, 0, {}))
    a(("pop", wt(3, "push") - 0.1, -15, 0.3, {}))
    for i in range(10):
        a(("blip", wt(3, "flips") + i * 0.12, -25, -0.4 if i % 2 else 0.4, {"f": 1500 if i % 2 else 1100, "d": 0.03}))
    a(("chime", wt(3, "billions") - 0.05, -16, 0, {}))
    a(("pop", wt(4, "water") - 0.2, -13, 0, {}))
    a(("ding", wt(4, "positive") - 0.05, -18, -0.3, {"f": 1760.0, "d": 0.6}))
    a(("ding", wt(4, "negative") - 0.05, -18, 0.3, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(5, "tugged") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(5, "twists") - 0.2, -17, 0.3, {"d": 0.45}))
    for i in range(14):
        a(("pop", wt(6, "bumping") - 0.3 + i * 0.1, -24, -0.6 + 0.09 * i, {}))
    a(("riser", wt(6, "jostling") - 0.4, -19, 0, {"d": 0.6}))
    a(("boom", wt(6, "heat") - 0.03, -10, 0, {}))
    a(("sparkle", wt(7, "water"), -19, 0, {"d": 0.8, "count": 8, "seed": 52}))
    a(("boom", wt(7, "fast") - 0.03, -13, 0, {}))
    for k, w in enumerate(["glass", "paper", "plastics"]):
        a(("pop", wt(8, w) - 0.12, -14, -0.4 + 0.4 * k, {}))
    a(("whoosh", wt(8, "through") - 0.3, -16, 0.5, {"d": 0.5}))
    a(("chime", wt(8, "hardly") - 0.05, -17, 0, {}))
    a(("pop", wt(9, "plate") - 0.1, -15, 0, {}))
    a(("riser", wt(9, "food") - 0.3, -20, 0, {"d": 0.5}))
    a(("ding", wt(9, "food") + 0.45, -18, 0.2, {"f": 2093.0, "d": 0.7}))
    return c
