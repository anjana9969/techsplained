MUSIC = "B"
ARP = [0, 1, 3, 2]
CTA_BEAT = 11
CUTS = [(1, "what", 0, -0.1), (10, "it", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    # 1 hook
    a(("pop", wt(1, "spinning") - 0.1, -15, -0.3, {}))
    a(("boom", wt(1, "fighting") - 0.05, -12, 0, {}))
    a(("pop", wt(1, "fighting") + 0.15, -16, 0.3, {}))
    a(("sparkle", wt(1, "what"), -18, 0, {"d": 0.9, "count": 9, "seed": 81}))
    a(("boom", wt(1, "spots", 1) - 0.05, -11, 0, {}))
    # 2 leftovers
    a(("pop", wt(2, "leftovers") - 0.2, -15, 0, {}))
    a(("riser", wt(2, "burning") - 0.45, -21, -0.3, {"d": 0.5}))
    a(("boom", wt(2, "burning") - 0.03, -14, -0.3, {}))
    a(("whoosh", wt(2, "next") - 0.3, -18, 0.3, {"d": 0.4}))
    a(("ding", wt(2, "cold") - 0.05, -17, 0.4, {"f": 2093.0, "d": 0.7}))
    # 3 question
    a(("pop", wt(3, "why") - 0.25, -13, 0, {}))
    a(("pop", wt(3, "same") - 0.1, -15, 0.4, {}))
    # 4 inside
    a(("whoosh_rev", wt(4, "inside") - 0.3, -16, 0, {"d": 0.5}))
    a(("ding", wt(4, "metal") - 0.05, -18, -0.3, {"f": 1318.5, "d": 0.6}))
    for i in range(5):
        a(("blip", wt(4, "bounce") + i * 0.22, -22, -0.5 if i % 2 else 0.5, {"f": 1500 + 200 * i, "d": 0.04}))
    a(("whoosh", wt(4, "crossing") - 0.3, -16, 0, {"d": 0.5}))
    a(("pop", wt(4, "crossing") + 0.05, -15, 0.3, {}))
    # 5 add up / cancel out
    a(("chime", wt(5, "add") - 0.05, -17, -0.3, {}))
    a(("boom", wt(5, "hot") - 0.05, -13, 0, {}))
    a(("whoosh_rev", wt(5, "cancel") - 0.3, -18, 0.3, {"d": 0.45}))
    a(("pop", wt(5, "nothing") - 0.1, -15, 0.3, {}))
    # 6 the catch
    a(("pop", wt(6, "catch:") - 0.15, -14, 0, {}))
    for i in range(8):
        a(("blip", wt(6, "don't") - 0.3 + i * 0.05, -21, -0.5 + i * 0.14, {"f": 900 + 90 * i, "d": 0.03}))
    a(("boom", wt(6, "move") - 0.1, -11, 0, {}))
    # 7 the food moves
    a(("pop", wt(7, "food") - 0.15, -14, 0, {}))
    a(("whoosh", wt(7, "has") - 0.3, -16, 0, {"d": 0.6}))
    a(("chime", wt(7, "has") - 0.02, -15, 0, {}))
    # 8 payoff
    a(("pop", wt(8, "every") - 0.1, -15, -0.3, {}))
    a(("sparkle", wt(8, "hot"), -19, 0.2, {"d": 0.9, "count": 9, "seed": 82}))
    a(("pop", wt(8, "out") - 0.1, -15, 0.3, {}))
    a(("ding", wt(8, "evenly") - 0.05, -16, 0, {"f": 1760.0, "d": 0.8}))
    a(("sparkle", wt(8, "evenly"), -18, 0, {"d": 1.0, "count": 11, "seed": 83}))
    # 9 stirrer
    a(("pop", wt(9, "without") - 0.15, -14, 0, {}))
    a(("whoosh", wt(9, "blades") - 0.35, -16, -0.3, {"d": 0.5}))
    a(("ding", wt(9, "blades") - 0.05, -18, 0.3, {"f": 1318.5, "d": 0.6}))
    for i in range(3):
        a(("whoosh", wt(9, "moving") - 0.2 + i * 0.4, -21, -0.4 + 0.4 * i, {"d": 0.35}))
    # 10 chocolate
    a(("pop", wt(10, "see") - 0.1, -15, 0, {}))
    a(("pop", wt(10, "grown-up") - 0.1, -15, -0.3, {}))
    a(("buzzer", wt(10, "stop") - 0.05, -21, 0, {}))
    a(("riser", wt(10, "chocolate") - 0.3, -20, 0, {"d": 0.6}))
    a(("pop", wt(10, "melts") - 0.1, -14, 0, {}))
    a(("ding", wt(10, "6") - 0.05, -16, 0, {"f": 1760.0, "d": 0.8}))
    a(("sparkle", wt(10, "apart"), -18, 0, {"d": 1.0, "count": 10, "seed": 84}))
    # 12 closer
    a(("pop", wt(12, "round") - 0.1, -15, 0, {}))
    a(("chime", wt(12, "remember") - 0.05, -18, 0, {}))
    return c
