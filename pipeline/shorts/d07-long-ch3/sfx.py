MUSIC = "D"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = [(6, "measurements", 0, -0.5)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(2, "one") - 0.1, -15, -0.3, {}))
    a(("riser", wt(2, "somewhere") - 0.3, -20, 0, {"d": 0.6}))
    a(("chime", wt(2, "ball") - 0.05, -16, 0, {}))
    a(("pop", wt(3, "second") - 0.1, -15, 0.3, {}))
    a(("whoosh", wt(3, "meet:") - 0.3, -16, 0, {"d": 0.6}))
    a(("ding", wt(3, "circle") - 0.05, -17, 0, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(3, "third") - 0.1, -15, 0, {}))
    a(("ding", wt(3, "2") - 0.05, -16, -0.3, {"f": 1760.0, "d": 0.5}))
    a(("ding", wt(3, "2") + 0.1, -16, 0.3, {"f": 1760.0, "d": 0.5}))
    a(("buzzer", wt(3, "space") - 0.05, -21, -0.3, {}))
    a(("pop", wt(4, "4") - 0.1, -14, 0, {}))
    a(("chime", wt(4, "atomic") - 0.05, -17, -0.3, {}))
    a(("pop", wt(4, "quartz") - 0.1, -14, 0.3, {}))
    a(("glitch", wt(4, "precise") - 0.05, -21, 0.3, {}))
    a(("riser", wt(5, "error") - 0.3, -20, 0, {"d": 0.7}))
    a(("buzzer", wt(5, "wrong") - 0.05, -22, 0, {}))
    a(("boom", wt(5, "same") - 0.05, -13, 0, {}))
    a(("pop", wt(6, "fourth") - 0.1, -14, 0.3, {}))
    a(("whoosh_rev", wt(6, "clock") - 0.3, -16, 0, {"d": 0.7}))
    a(("ding", wt(6, "too") - 0.05, -15, 0, {"f": 2093.0, "d": 0.7}))
    for i, w in enumerate(["east-west", "north-south", "up-down", "time"]):
        a(("pop", wt(6, w) - 0.1, -15, -0.4 + 0.27 * i, {}))
    a(("sparkle", wt(6, "time"), -18, 0, {"d": 1.0, "count": 11, "seed": 74}))
    for i in range(8):
        a(("blip", wt(7, "many") - 0.3 + i * 0.1, -23, -0.6 + 0.17 * i, {"f": 1500 + 100 * i, "d": 0.03}))
    a(("chime", wt(7, "better") - 0.05, -15, 0, {}))
    return c
