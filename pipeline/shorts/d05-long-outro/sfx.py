MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = 2
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("whoosh", 0.0, -17, 0.3, {"d": 0.5}))
    for k, w in enumerate(["magnetic", "one-time", "phones"]):
        a(("pop", wt(1, w) - 0.15, -14, -0.4 + 0.4 * k, {}))
    a(("chime", wt(1, "token") - 0.05, -16, 0, {}))
    for k, w in enumerate(["card", "phone", "watch"]):
        a(("pop", wt(3, w) - 0.2, -14, -0.4 + 0.4 * k, {}))
    a(("pop", wt(3, "comments") - 0.2, -15, 0, {}))
    return c
