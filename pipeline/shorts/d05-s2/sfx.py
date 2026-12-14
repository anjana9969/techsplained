MUSIC = "C"
ARP = [0, 2, 1, 3]
CTA_BEAT = 11
CUTS = [(5, "makes", 0, -0.12), (5, "that", 0, -0.12), (6, "pushes", 0, -0.12), (6, "it's", 0, -0.12), (8, "and", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    # 1 hook
    a(("pop", wt(1, "card") - 0.1, -16, 0, {}))
    a(("ding", wt(1, "chip") - 0.05, -17, -0.3, {"f": 1760.0, "d": 0.6}))
    a(("boom", wt(1, "no") - 0.05, -12, 0, {}))
    a(("buzzer", wt(1, "battery") - 0.02, -22, 0.3, {}))
    a(("pop", wt(1, "where") - 0.15, -14, 0.3, {}))
    a(("sparkle", wt(1, "power"), -18, -0.3, {"d": 0.9, "count": 9, "seed": 51}))
    # 2 tap and pay
    a(("whoosh", wt(2, "tap") - 0.2, -16, 0.4, {"d": 0.5}))
    for i in range(4):
        a(("blip", wt(2, "machine") + i * 0.18, -23, 0, {"f": 1800 + 150 * i, "d": 0.04}))
    a(("ding", wt(2, "blink") - 0.05, -15, 0, {"f": 2093.0, "d": 0.5}))
    a(("chime", wt(2, "paid") - 0.05, -15, 0.3, {}))
    # 3 question
    a(("pop", wt(3, "can't") - 0.1, -15, 0, {}))
    a(("buzzer", wt(3, "electricity") - 0.05, -22, 0.3, {}))
    a(("pop", wt(3, "what") - 0.15, -13, 0, {}))
    # 4 inside: the antenna
    a(("whoosh_rev", wt(4, "hidden") - 0.3, -16, 0, {"d": 0.5}))
    a(("riser", wt(4, "plastic") - 0.2, -21, 0, {"d": 0.9}))
    a(("ding", wt(4, "copper") - 0.05, -17, 0.3, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(4, "wound") - 0.1, -15, 0, {}))
    a(("chime", wt(4, "antenna") - 0.05, -15, 0, {}))
    # 5 the machine's coil and field
    a(("pop", wt(5, "coil") - 0.1, -15, 0.3, {}))
    a(("pop", wt(5, "invisible") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(5, "magnetic") - 0.3, -16, 0, {"d": 0.6}))
    for i in range(14):
        a(("blip", wt(5, "flips") + i * 0.09, -25, -0.5 if i % 2 else 0.5, {"f": 1700 if i % 2 else 1300, "d": 0.03}))
    a(("riser", wt(5, "13") - 0.5, -20, 0, {"d": 0.6}))
    a(("boom", wt(5, "times") - 0.03, -13, 0, {}))
    a(("sparkle", wt(5, "times"), -18, 0, {"d": 1.0, "count": 10, "seed": 52}))
    # 6 the field pushes electricity round the loop; same trick as a wireless charger
    a(("whoosh", wt(6, "bring") - 0.1, -17, 0, {"d": 0.7}))
    a(("sparkle", wt(6, "pushes"), -17, 0, {"d": 1.0, "count": 12, "seed": 53}))
    a(("boom", wt(6, "pushes") - 0.05, -13, 0, {}))
    a(("pop", wt(6, "same") - 0.1, -14, 0, {}))
    a(("ding", wt(6, "charger") - 0.05, -17, 0, {"f": 1760.0, "d": 0.6}))
    # 7 the chip wakes up and chats
    a(("riser", wt(7, "wakes") - 0.4, -20, 0, {"d": 0.5}))
    a(("chime", wt(7, "wakes") + 0.05, -15, -0.3, {}))
    a(("pop", wt(7, "long") - 0.1, -14, -0.3, {}))
    a(("pop", wt(7, "enough") + 0.15, -14, 0.3, {}))
    # 8 the chip answers; under a second
    a(("pop", wt(8, "answers") - 0.1, -15, 0, {}))
    for i in range(7):
        a(("blip", wt(8, "changes") + i * 0.12, -23, -0.4 + 0.13 * i, {"f": 2200 if i % 2 else 1600, "d": 0.035}))
    for i in range(6):
        a(("blip", wt(8, "whole") + i * 0.22, -24, 0, {"f": 2600, "d": 0.02}))
    a(("ding", wt(8, "over") + 0.1, -16, 0.3, {"f": 2093.0, "d": 0.6}))
    a(("boom", wt(8, "less") - 0.05, -12, 0, {}))
    a(("sparkle", wt(8, "second"), -18, 0, {"d": 1.0, "count": 10, "seed": 54}))
    # 9 the field fades fast
    a(("pop", wt(9, "close") - 0.1, -15, -0.3, {}))
    a(("whoosh_rev", wt(9, "fades") - 0.2, -17, 0, {"d": 0.6}))
    a(("buzzer", wt(9, "fast") + 0.3, -23, 0.3, {}))
    a(("ding", wt(9, "few") - 0.05, -17, 0, {"f": 1318.5, "d": 0.6}))
    # 10 the wave symbol, copper inside
    a(("pop", wt(10, "see") - 0.1, -15, 0, {}))
    a(("chime", wt(10, "wave") - 0.05, -16, -0.3, {}))
    a(("riser", wt(10, "copper") - 0.4, -20, 0, {"d": 0.6}))
    a(("boom", wt(10, "inside") - 0.05, -13, 0, {}))
    a(("sparkle", wt(10, "inside"), -18, 0.2, {"d": 1.0, "count": 11, "seed": 55}))
    # 12 closer
    a(("pop", wt(12, "tap") - 0.1, -15, 0, {}))
    a(("chime", wt(12, "remember") - 0.05, -18, 0, {}))
    return c
