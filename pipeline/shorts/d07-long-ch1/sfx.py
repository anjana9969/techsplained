MUSIC = "B"
ARP = [0, 1, 3, 2]
CTA_BEAT = None
CUTS = [(6, "and", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("chime", wt(1, "clocks") - 0.05, -16, 0, {}))
    a(("sparkle", wt(2, "30"), -18, 0, {"d": 1.0, "count": 12, "seed": 72}))
    a(("pop", wt(2, "20,000") - 0.1, -15, 0.3, {}))
    a(("whoosh", wt(2, "zooms") - 0.3, -15, 0, {"d": 0.5}))
    a(("boom", wt(2, "twice") - 0.05, -13, 0, {}))
    for i in range(6):
        a(("blip", wt(3, "6") + i * 0.12, -22, -0.5 + 0.2 * i, {"f": 1400 + 120 * i, "d": 0.04}))
    a(("pop", wt(3, "anywhere") - 0.1, -15, 0, {}))
    for i in range(4):
        a(("ding", wt(3, "4") - 0.05 + i * 0.1, -19, -0.45 + 0.3 * i, {"f": [1318.5, 1568.0, 1760.0, 2093.0][i], "d": 0.5}))
    a(("whoosh_rev", wt(4, "inside") - 0.3, -16, 0, {"d": 0.5}))
    a(("chime", wt(4, "atomic") - 0.05, -15, 0, {}))
    for i in range(8):
        a(("blip", wt(4, "billionths") - 0.1 + i * 0.06, -24, 0, {"f": 2600, "d": 0.02}))
    a(("ding", wt(4, "second") - 0.05, -17, 0, {"f": 2093.0, "d": 0.6}))
    a(("pop", wt(5, "calling") - 0.1, -15, 0, {}))
    a(("pop", wt(5, "time") - 0.1, -14, -0.3, {}))
    a(("pop", wt(5, "where") - 0.1, -14, 0.3, {}))
    a(("riser", wt(6, "lighthouse") - 0.5, -20, 0, {"d": 0.6}))
    a(("chime", wt(6, "lighthouse") + 0.05, -16, 0, {}))
    a(("sparkle", wt(6, "world"), -18, 0, {"d": 1.0, "count": 11, "seed": 73}))
    a(("boom", wt(6, "free") - 0.05, -12, 0, {}))
    return c
