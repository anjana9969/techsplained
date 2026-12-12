MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("pop", wt(1, "soup") - 0.08, -16, 0, {}))
    a(("ding", wt(1, "minutes") - 0.05, -18, 0, {"f": 1760.0, "d": 0.6}))
    a(("buzzer", wt(1, "flame") + 0.1, -20, -0.4, {}))
    a(("buzzer", wt(1, "coil") + 0.1, -20, 0.4, {}))
    a(("boom", wt(2, "heat") - 0.1, -12, 0, {}))
    a(("riser", wt(3, "inside") - 0.5, -20, 0, {"d": 0.5}))
    a(("sparkle", wt(3, "inside") + 0.1, -18, 0, {"d": 1.0, "count": 10, "seed": 31}))
    for k, w in enumerate(["waves", "hot", "spins", "door", "myths"]):
        a(("pop", wt(4, w) - 0.15, -14, -0.4 + 0.2 * k, {}))
    a(("whoosh_rev", wt(5, "start") - 0.2, -15, 0, {"d": 0.8}))
    a(("chime", wt(5, "makes") - 0.05, -16, 0, {}))
    return c
