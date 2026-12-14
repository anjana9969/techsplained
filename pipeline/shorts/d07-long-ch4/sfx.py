MUSIC = "A"
ARP = [0, 1, 2, 3]
CTA_BEAT = None
CUTS = [(6, "and", 0, -0.12), (7, "once", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("whoosh", wt(2, "race") - 0.3, -14, -0.4, {"d": 0.6}))
    a(("whoosh", wt(2, "race") + 0.3, -17, 0.4, {"d": 0.5}))
    a(("riser", wt(2, "14,000") - 0.5, -19, 0, {"d": 0.7}))
    a(("boom", wt(2, "hour") - 0.05, -13, 0, {}))
    a(("pop", wt(3, "moving") - 0.1, -15, 0.3, {}))
    a(("whoosh_rev", wt(3, "slower") - 0.3, -17, 0, {"d": 0.6}))
    a(("ding", wt(3, "7") - 0.05, -16, 0, {"f": 1318.5, "d": 0.7}))
    a(("pop", wt(4, "faster") - 0.1, -15, -0.3, {}))
    a(("riser", wt(4, "gravity") - 0.3, -20, 0, {"d": 0.6}))
    a(("pop", wt(4, "weaker") - 0.1, -15, 0, {}))
    a(("ding", wt(4, "45") - 0.05, -16, 0, {"f": 1760.0, "d": 0.7}))
    a(("pop", wt(5, "together") - 0.3, -15, -0.3, {}))
    a(("pop", wt(5, "together") + 0.1, -15, 0.3, {}))
    a(("riser", wt(5, "38") - 0.6, -19, 0, {"d": 0.6}))
    a(("boom", wt(5, "38") - 0.05, -11, 0, {}))
    a(("sparkle", wt(5, "38"), -18, 0, {"d": 1.0, "count": 11, "seed": 75}))
    a(("pop", wt(6, "tiny") - 0.1, -15, 0, {}))
    a(("whoosh", wt(6, "signals") - 0.2, -16, 0.3, {"d": 0.9}))
    a(("boom", wt(6, "10") - 0.05, -11, 0, {}))
    for i in range(3):
        a(("pop", wt(6, "growing") - 0.1 + i * 0.35, -16, -0.3 + 0.3 * i, {}))
    a(("pop", wt(7, "engineers") - 0.1, -15, -0.4, {}))
    for i in range(5):
        a(("blip", wt(7, "slower") - 0.2 + i * 0.1, -23, 0.3, {"f": 1800 - 120 * i, "d": 0.04}))
    a(("chime", wt(7, "launch") - 0.05, -16, 0, {}))
    a(("whoosh", wt(7, "once") - 0.3, -15, 0, {"d": 0.5}))
    a(("ding", wt(7, "step") - 0.05, -15, 0, {"f": 2093.0, "d": 0.8}))
    a(("sparkle", wt(7, "step"), -18, 0, {"d": 1.0, "count": 10, "seed": 76}))
    a(("chime", wt(7, "control") - 0.05, -16, 0.3, {}))
    return c
