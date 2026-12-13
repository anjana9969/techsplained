MUSIC = "D"
ARP = [0, 2, 3, 1]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "watches") - 0.05, -14, 0, {}))
    a(("pop", wt(2, "phones") - 0.15, -14, -0.4, {}))
    a(("pop", wt(2, "smartwatches") - 0.15, -14, 0.4, {}))
    a(("ding", wt(2, "tap") + 0.35, -15, 0, {"f": 2093.0, "d": 0.6}))
    a(("whoosh", wt(2, "same") - 0.3, -18, 0, {"d": 0.5}))
    a(("pop", wt(3, "further:") - 0.1, -15, 0, {}))
    a(("pop", wt(3, "real") - 0.3, -15, 0, {}))
    a(("buzzer", wt(3, "don't") + 0.0, -19, 0, {}))
    a(("boom", wt(3, "don't") + 0.35, -13, 0, {}))
    a(("whoosh", wt(4, "add") - 0.2, -16, 0.3, {"d": 0.6}))
    a(("pop", wt(4, "stand-in") - 0.2, -14, 0, {}))
    a(("sparkle", wt(4, "stand-in"), -18, 0, {"d": 0.9, "count": 9, "seed": 131}))
    a(("ding", wt(4, "device") - 0.05, -17, -0.3, {"f": 1318.5, "d": 0.6}))
    a(("boom", wt(4, "token") - 0.05, -11, 0, {}))
    a(("pop", wt(5, "one-time") - 0.2, -14, 0.3, {}))
    a(("pop", wt(5, "card") - 0.2, -15, 0.4, {}))
    a(("pop", wt(6, "shop") - 0.2, -15, -0.3, {}))
    a(("chime", wt(6, "never") - 0.05, -16, 0, {}))
    a(("pop", wt(7, "before") - 0.1, -15, 0.3, {}))
    for k, w in enumerate(["face", "fingerprint", "passcode"]):
        a(("pop", wt(7, w) - 0.15, -14, -0.4 + 0.4 * k, {}))
    a(("chime", wt(7, "passcode") + 0.3, -17, 0, {}))
    a(("whoosh_rev", wt(8, "lost") - 0.4, -17, -0.3, {"d": 0.45}))
    a(("pop", wt(8, "switched") - 0.2, -15, 0.3, {}))
    a(("blip", wt(8, "off") - 0.05, -13, 0.3, {"f": 900, "d": 0.07}))
    a(("chime", wt(8, "real") - 0.05, -16, 0, {}))
    return c
