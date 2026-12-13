MUSIC = "A"
ARP = [0, 1, 3, 2]
CTA_BEAT = None
CUTS = [(3, "electricity", 0, -0.12), (4, "pushes", 0, -0.12), (4, "it's", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "battery") - 0.05, -14, 0, {}))
    a(("whoosh_rev", wt(2, "hidden") - 0.3, -16, 0, {"d": 0.5}))
    a(("riser", wt(2, "plastic") - 0.2, -21, 0, {"d": 0.9}))
    a(("ding", wt(2, "copper") - 0.05, -17, 0.3, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(2, "wound") - 0.1, -15, 0, {}))
    a(("chime", wt(2, "antenna") - 0.05, -15, 0, {}))
    a(("pop", wt(3, "coil") - 0.1, -15, 0.3, {}))
    for i in range(12):
        a(("blip", wt(3, "back") + i * 0.1, -25, -0.5 if i % 2 else 0.5, {"f": 1700 if i % 2 else 1300, "d": 0.03}))
    a(("pop", wt(3, "invisible") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(3, "magnetic") - 0.3, -16, 0, {"d": 0.6}))
    a(("whoosh", wt(4, "bring") - 0.1, -17, 0, {"d": 0.7}))
    a(("sparkle", wt(4, "pushes"), -17, 0, {"d": 1.0, "count": 12, "seed": 111}))
    a(("boom", wt(4, "pushes") - 0.05, -13, 0, {}))
    a(("pop", wt(4, "same") - 0.1, -14, 0, {}))
    a(("ding", wt(4, "charger") - 0.05, -17, 0, {"f": 1760.0, "d": 0.6}))
    a(("riser", wt(5, "wakes") - 0.4, -20, 0, {"d": 0.5}))
    a(("chime", wt(5, "wakes") + 0.05, -15, -0.3, {}))
    a(("pop", wt(5, "chat") - 0.3, -14, -0.3, {}))
    a(("pop", wt(5, "chat") + 0.05, -14, 0.3, {}))
    a(("glitch", wt(6, "tiny") - 0.1, -23, 0, {}))
    for i in range(7):
        a(("blip", wt(6, "changes") + i * 0.14, -23, 0, {"f": 2000 if i % 2 else 1500, "d": 0.03}))
    a(("ding", wt(6, "reads") - 0.05, -17, 0.4, {"f": 2093.0, "d": 0.6}))
    a(("boom", wt(7, "less") - 0.05, -12, 0, {}))
    a(("sparkle", wt(7, "half"), -17, 0, {"d": 0.9, "count": 10, "seed": 112}))
    a(("whoosh_rev", wt(8, "away") - 0.3, -17, -0.3, {"d": 0.5}))
    a(("buzzer", wt(8, "gone") - 0.05, -21, 0, {}))
    a(("pop", wt(8, "never") - 0.1, -14, -0.3, {}))
    a(("chime", wt(8, "charging") - 0.05, -15, 0, {}))
    return c
