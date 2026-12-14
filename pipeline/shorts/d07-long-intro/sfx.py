MUSIC = "A"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("pop", wt(1, "knows") - 0.1, -15, 0, {}))
    a(("ding", wt(1, "few") - 0.05, -17, 0.3, {"f": 1760.0, "d": 0.6}))
    a(("whoosh", wt(1, "even") - 0.2, -16, 0, {"d": 0.6}))
    a(("boom", wt(1, "nowhere") - 0.05, -13, 0, {}))
    a(("pop", wt(2, "signs") - 0.1, -15, -0.3, {}))
    a(("buzzer", wt(2, "ask") - 0.05, -22, 0.3, {}))
    a(("pop", wt(2, "telling") - 0.1, -13, 0, {}))
    a(("riser", wt(3, "circling") - 0.4, -19, 0, {"d": 0.9}))
    a(("boom", wt(3, "20,000") - 0.05, -12, 0, {}))
    a(("sparkle", wt(3, "head"), -18, 0, {"d": 0.9, "count": 9, "seed": 71}))
    for i, (w, n) in enumerate([("satellites", 0), ("time", 0), ("why", 0), ("einstein", 0), ("why", 1)]):
        a(("whoosh", wt(4, w, n) - 0.35, -18, 0.4, {"d": 0.35}))
        a(("pop", wt(4, w, n) - 0.05, -15, -0.2 + 0.1 * i, {}))
    a(("riser", wt(5, "up") - 0.3, -19, 0, {"d": 0.8}))
    a(("chime", wt(5, "satellites") - 0.05, -15, 0, {}))
    return c
