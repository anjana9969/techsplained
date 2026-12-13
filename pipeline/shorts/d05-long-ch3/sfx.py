MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = [(7, "copied", 0, -0.5)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "code") - 0.05, -14, 0, {}))
    a(("whoosh", wt(2, "air") - 0.5, -17, 0.3, {"d": 0.6}))
    a(("glitch", wt(2, "copy") - 0.15, -20, -0.3, {}))
    a(("pop", wt(2, "later") - 0.1, -14, 0, {}))
    a(("sparkle", wt(3, "clever"), -17, 0.3, {"d": 0.9, "count": 9, "seed": 121}))
    a(("chime", wt(3, "clever") - 0.05, -16, 0, {}))
    a(("pop", wt(4, "every") - 0.1, -15, 0.3, {}))
    for k in range(3):
        a(("pop", wt(4, "brand-new") - 0.2 + 0.9 * k, -14, -0.3 + 0.3 * k, {}))
        a(("blip", wt(4, "brand-new") + 0.9 * k, -20, 0, {"f": 2200 + 200 * k, "d": 0.05}))
    a(("ding", wt(4, "one") - 0.05, -17, 0, {"f": 1760.0, "d": 0.6}))
    a(("whoosh_rev", wt(5, "key") - 0.35, -17, 0, {"d": 0.45}))
    a(("ding", wt(5, "key") - 0.02, -17, 0, {"f": 1318.5, "d": 0.6}))
    a(("boom", wt(5, "locked") - 0.05, -13, 0, {}))
    a(("buzzer", wt(5, "never") + 0.15, -21, 0.3, {}))
    a(("pop", wt(6, "bank") - 0.2, -15, 0.3, {}))
    a(("whoosh", wt(6, "checks") - 0.2, -18, 0, {"d": 0.5}))
    a(("chime", wt(6, "real") - 0.05, -15, 0, {}))
    a(("boom", wt(7, "once") - 0.05, -12, 0, {}))
    a(("pop", wt(7, "copied") - 0.3, -15, -0.3, {}))
    a(("buzzer", wt(7, "turned") - 0.05, -17, 0.3, {}))
    a(("pop", wt(8, "ticket") - 0.15, -15, 0, {}))
    a(("boom", wt(8, "used") - 0.05, -11, 0, {}))
    a(("pop", wt(9, "copied") - 0.15, -14, 0, {}))
    a(("boom", wt(9, "useless") - 0.05, -12, 0, {}))
    return c
