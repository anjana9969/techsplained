MUSIC = "C"
ARP = [0, 1, 2, 3]
CTA_BEAT = None
CUTS = [(3, "other", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "pin") - 0.05, -14, 0, {}))
    a(("blip", wt(2, "pin") - 0.05, -18, -0.3, {"f": 2600, "d": 0.06}))
    a(("pop", wt(2, "banks") - 0.2, -15, 0.3, {}))
    a(("riser", wt(2, "limit") - 0.1, -21, 0, {"d": 1.2}))
    a(("ding", wt(2, "pay") + 0.2, -17, 0, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(3, "uk") - 0.1, -15, 0, {}))
    a(("boom", wt(3, "£100") - 0.05, -13, 0, {}))
    a(("whoosh", wt(3, "in", 1) - 0.5, -17, 0, {"d": 0.5}))
    a(("blip", wt(3, "in", 1) + 0.05, -14, 0, {"f": 800, "d": 0.06}))
    for k in range(4):
        a(("blip", wt(3, "type") + k * (wt(3, "pin") + 0.4 - wt(3, "type")) / 4, -16, 0.2, {"f": 1500, "d": 0.05}))
    a(("chime", wt(3, "pin") + 0.45, -16, 0, {}))
    a(("whoosh_rev", wt(3, "other") - 0.3, -16, 0, {"d": 0.5}))
    for k in range(4):
        a(("pop", wt(3, "own") - 0.45 + k * 0.15, -16, -0.4 + 0.27 * k, {}))
    t0, t1 = wt(4, "several") - 0.3, wt(4, "pin") + 0.1
    for k in range(4):
        a(("blip", t0 + k * (t1 - t0) / 4 + 0.05, -15, -0.3, {"f": 2093, "d": 0.06}))
    a(("buzzer", wt(4, "pin") - 0.05, -19, 0.3, {}))
    a(("pop", wt(4, "really") - 0.2, -15, 0, {}))
    a(("pop", wt(5, "wallets") - 0.15, -15, -0.3, {}))
    a(("riser", wt(5, "more") - 0.3, -20, 0.3, {"d": 0.7}))
    a(("chime", wt(5, "proved") - 0.05, -16, 0, {}))
    a(("ding", wt(5, "unlocking") + 0.35, -16, -0.3, {"f": 2093.0, "d": 0.6}))
    a(("whoosh", wt(6, "missing") - 0.5, -17, 0.3, {"d": 0.6}))
    a(("pop", wt(6, "tell") - 0.25, -14, -0.3, {}))
    a(("pop", wt(6, "bank") - 0.25, -14, 0, {}))
    a(("boom", wt(6, "block") - 0.05, -11, 0.3, {}))
    return c
