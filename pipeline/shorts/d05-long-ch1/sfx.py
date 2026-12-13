MUSIC = "C"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = [(7, "so", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "close") - 0.05, -14, 0, {}))
    a(("whoosh", wt(2, "radio") - 0.3, -17, -0.3, {"d": 0.45}))
    a(("boom", wt(2, "nfc") - 0.05, -13, 0, {}))
    for k, w in enumerate(["near", "field", "communication"]):
        a(("pop", wt(2, w) - 0.1, -15, -0.4 + 0.4 * k, {}))
    a(("riser", wt(3, "signal") - 0.4, -21, 0, {"d": 0.5}))
    for i in range(10):
        a(("blip", wt(3, "flips") + i * 0.09, -25, -0.4 if i % 2 else 0.4, {"f": 2200 if i % 2 else 1800, "d": 0.025}))
    for i in range(10):
        a(("blip", wt(3, "13.56") + i * 0.12, -25, 0, {"f": 900 + 120 * i, "d": 0.03}))
    a(("boom", wt(3, "million") + 0.3, -12, 0, {}))
    a(("pop", wt(4, "wi-fi") - 0.1, -15, -0.3, {}))
    a(("whoosh_rev", wt(4, "nfc") - 0.3, -17, 0.3, {"d": 0.45}))
    a(("pop", wt(4, "close:") - 0.1, -14, 0, {}))
    a(("ding", wt(4, "4") - 0.05, -16, 0, {"f": 1760.0, "d": 0.7}))
    a(("whoosh", wt(5, "further") - 0.2, -17, 0, {"d": 0.7}))
    a(("buzzer", wt(5, "stops") - 0.05, -19, 0, {}))
    a(("chime", wt(6, "purpose") - 0.05, -15, 0, {}))
    a(("pop", wt(7, "right") - 0.1, -15, -0.3, {}))
    a(("blip", wt(7, "shop") + 0.0, -15, 0.3, {"f": 1500, "d": 0.06}))
    a(("pop", wt(7, "first") - 0.1, -15, 0.3, {}))
    a(("whoosh", wt(7, "walking") - 0.2, -18, -0.4, {"d": 1.0}))
    a(("ding", wt(7, "won't") - 0.05, -17, 0, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(8, "harder") - 0.1, -15, 0.3, {}))
    a(("chime", wt(8, "listen") - 0.05, -17, 0, {}))
    a(("pop", wt(9, "power") - 0.1, -14, 0.3, {}))
    a(("boom", wt(9, "battery") - 0.05, -11, 0, {}))
    return c
