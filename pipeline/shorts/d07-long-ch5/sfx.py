MUSIC = "B"
ARP = [0, 2, 3, 1]
CTA_BEAT = None
CUTS = [(2, "walls", 0, -0.12), (5, "roughly", 0, -0.3), (6, "plain", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("chime", wt(2, "clear") - 0.05, -16, 0, {}))
    for i in range(3):
        a(("glitch", wt(2, "walls") + 0.05 + i * 0.25, -21, -0.4 + 0.4 * i, {}))
    a(("boom", wt(2, "block") - 0.05, -12, 0, {}))
    a(("pop", wt(3, "hidden") - 0.1, -15, 0, {}))
    a(("pop", wt(3, "clues:") - 0.1, -15, 0.3, {}))
    a(("ding", wt(3, "wi-fi") - 0.05, -17, -0.4, {"f": 1568.0, "d": 0.5}))
    a(("ding", wt(3, "towers") - 0.05, -17, 0.4, {"f": 1318.5, "d": 0.5}))
    for i in range(12):
        a(("pop", wt(4, "map") - 0.2 + i * 0.12, -21, -0.6 + 0.1 * i, {}))
    a(("chime", wt(4, "yours") - 0.05, -17, 0, {}))
    for i in range(4):
        a(("blip", wt(5, "knows") - 0.4 + i * 0.15, -22, 0.3, {"f": 2000 + 100 * i, "d": 0.04}))
    a(("whoosh", wt(5, "roughly") - 0.4, -16, 0, {"d": 0.5}))
    a(("chime", wt(5, "indoors") - 0.05, -15, 0, {}))
    a(("pop", wt(6, "internet") - 0.1, -15, 0, {}))
    for i in range(5):
        a(("blip", wt(6, "slowly:") + i * 0.5, -24, 0, {"f": 1200, "d": 0.05}))
    a(("buzzer", wt(6, "50") - 0.05, -21, 0, {}))
    a(("riser", wt(6, "12.5") - 0.6, -19, 0, {"d": 0.7}))
    a(("boom", wt(6, "12.5") - 0.05, -12, 0, {}))
    a(("whoosh", wt(7, "grabs") - 0.3, -15, 0.3, {"d": 0.5}))
    for i in range(10):
        a(("blip", wt(7, "internet") + i * 0.05, -24, 0.3, {"f": 2200 + 60 * i, "d": 0.02}))
    a(("ding", wt(7, "finds") - 0.05, -15, 0, {"f": 2093.0, "d": 0.7}))
    a(("boom", wt(7, "faster") - 0.05, -12, 0, {}))
    a(("sparkle", wt(7, "faster"), -18, 0, {"d": 1.0, "count": 11, "seed": 77}))
    return c
