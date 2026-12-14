MUSIC = "C"
ARP = [0, 2, 1, 3]
CTA_BEAT = 3
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    for i, (b, w) in enumerate([(1, "time"), (1, "distance"), (1, "clock"), (2, "einstein"), (2, "wi-fi")]):
        a(("whoosh", wt(b, w) - 0.4, -18, -0.4, {"d": 0.35}))
        a(("pop", wt(b, w) - 0.1, -15, 0, {}))
        a(("ding", wt(b, w) + 0.3, -21, 0.4, {"f": [1318.5, 1568.0, 1760.0, 2093.0, 2349.3][i], "d": 0.4}))
    a(("pop", wt(4, "remote") - 0.1, -15, -0.3, {}))
    a(("pop", wt(4, "found") - 0.1, -14, 0, {}))
    a(("chime", wt(4, "comments") - 0.05, -15, 0, {}))
    return c
