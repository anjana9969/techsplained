MUSIC = "C"
ARP = [0, 2, 3, 1]
CTA_BEAT = None
CUTS = [(5, "speed", 0, -0.12), (7, "if", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("whoosh", wt(2, "light:") - 0.4, -14, -0.5, {"d": 0.35}))
    a(("whoosh", wt(2, "light:") + 0.2, -16, 0.5, {"d": 0.35}))
    a(("riser", wt(2, "300,000") - 0.5, -19, 0, {"d": 0.6}))
    a(("boom", wt(2, "second") - 0.05, -13, 0, {}))
    a(("pop", wt(3, "above") - 0.1, -15, -0.3, {}))
    for i in range(10):
        a(("blip", wt(3, "signal") + i * 0.12, -24, 0, {"f": 1500 + 80 * i, "d": 0.03}))
    a(("ding", wt(3, "0.07") - 0.05, -15, 0, {"f": 1760.0, "d": 0.7}))
    a(("pop", wt(4, "compares") - 0.1, -15, 0.3, {}))
    a(("pop", wt(4, "written") - 0.1, -15, -0.3, {}))
    a(("ding", wt(4, "arrives") - 0.05, -16, 0.3, {"f": 1318.5, "d": 0.6}))
    a(("chime", wt(4, "arrives") + 0.4, -17, 0, {}))
    a(("pop", wt(5, "longer") - 0.1, -15, -0.3, {}))
    a(("pop", wt(5, "farther") - 0.1, -15, 0.3, {}))
    a(("boom", wt(5, "speed") - 0.05, -13, 0, {}))
    a(("ding", wt(5, "distance") - 0.05, -16, 0, {"f": 2093.0, "d": 0.6}))
    a(("whoosh", wt(5, "car") - 0.3, -15, 0, {"d": 0.9}))
    a(("pop", wt(6, "never") - 0.1, -15, 0, {}))
    a(("buzzer", wt(6, "back") - 0.05, -21, 0, {}))
    a(("chime", wt(6, "listens") - 0.05, -15, 0, {}))
    for i in range(6):
        a(("blip", wt(7, "timing") + i * 0.15, -24, 0, {"f": 2400, "d": 0.02}))
    a(("pop", wt(7, "millionth") - 0.1, -14, 0, {}))
    a(("whoosh", wt(7, "300") - 0.4, -16, 0.3, {"d": 0.5}))
    a(("boom", wt(7, "300") - 0.05, -11, 0, {}))
    return c
