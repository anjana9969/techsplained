MUSIC = "D"
ARP = [0, 1, 2, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("whoosh", wt(1, "tap") - 0.4, -16, -0.3, {"d": 0.5}))
    a(("blip", wt(1, "split") + 0.1, -18, 0.3, {"f": 2600, "d": 0.08}))
    a(("ding", wt(1, "beep") - 0.03, -12, 0.3, {"f": 2093.0, "d": 0.6}))
    a(("chime", wt(1, "paid") - 0.05, -16, 0, {}))
    a(("sparkle", wt(1, "paid"), -18, 0, {"d": 0.9, "count": 9, "seed": 101}))
    a(("pop", wt(2, "chip") - 0.1, -15, -0.3, {}))
    a(("boom", wt(2, "battery") - 0.05, -12, 0.3, {}))
    a(("pop", wt(2, "talk") - 0.25, -13, 0, {}))
    a(("whoosh", wt(3, "air") - 0.5, -17, 0.3, {"d": 0.6}))
    a(("glitch", wt(3, "copy") - 0.1, -20, -0.3, {}))
    a(("pop", wt(3, "copy") - 0.05, -14, 0, {}))
    for k, w in enumerate(["radio", "power", "one-time", "phones", "pin"]):
        a(("pop", wt(4, w) - 0.15, -14, -0.45 + 0.22 * k, {}))
    a(("chime", wt(5, "radio") - 0.05, -16, 0, {}))
    return c
