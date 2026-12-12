MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = 2
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("whoosh", 0.0, -17, 0.3, {"d": 0.5}))
    for k, w in enumerate(["magnetron", "water", "plate", "door"]):
        a(("pop", wt(1, w) - 0.15, -14, -0.45 + 0.3 * k, {}))
    a(("chime", wt(1, "inside") - 0.05, -16, 0, {}))
    a(("pop", wt(3, "surprised") - 0.2, -14, 0, {}))
    a(("pop", wt(3, "comments") - 0.1, -15, 0.3, {}))
    return c
