MUSIC = "D"
ARP = [0, 2, 3, 1]
CTA_BEAT = 10
CUTS = [(4, "carved", 0, -0.3), (7, "three", 0, -0.4)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    # 1
    a(("whoosh", wt(1, "sideways") - 0.2, -14, 0.3, {"d": 0.6}))
    a(("pop", wt(1, "sideways") + 0.1, -16, 0.4, {}))
    a(("blip", wt(1, "turns") - 0.05, -14, 0, {"f": 2400, "d": 0.05}))
    a(("sparkle", wt(1, "turns"), -19, 0, {"d": 0.9, "count": 9, "seed": 31}))
    a(("pop", wt(1, "know") - 0.2, -12, 0, {}))
    # 2
    a(("pop", wt(2, "no") - 0.1, -14, -0.3, {}))
    a(("buzzer", wt(2, "no") + 0.15, -22, -0.3, {}))
    a(("riser", wt(2, "always") - 0.4, -20, 0, {"d": 0.5}))
    a(("boom", wt(2, "down") - 0.05, -12, 0, {}))
    # 3
    a(("sparkle", B[2]["scene_start"] + 0.1, -21, 0, {"d": 0.8, "count": 8, "seed": 32}))
    a(("pop", wt(3, "feels") - 0.1, -15, 0.4, {}))
    a(("pop", wt(3, "turn") - 0.25, -13, 0, {}))
    # 4
    a(("riser", wt(4, "chip") - 0.4, -20, 0, {"d": 0.5}))
    a(("boom", wt(4, "chip") - 0.03, -13, 0, {}))
    a(("ding", wt(4, "accelerometer") - 0.05, -19, -0.3, {"f": 1760.0, "d": 1.0}))
    a(("pop", wt(4, "weight") - 0.1, -15, 0.3, {}))
    a(("pop", wt(4, "springs") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(4, "hair") - 0.45, -17, -0.5, {"d": 0.5}))
    a(("pop", wt(4, "hair") - 0.05, -14, 0, {}))
    # 5
    a(("pop", wt(5, "just") - 0.1, -13, 0, {}))
    a(("pop", wt(5, "moved") - 0.25, -14, 0.4, {}))
    # 6
    a(("riser", wt(6, "fingers") - 0.5, -20, 0, {"d": 0.6}))
    a(("pop", wt(6, "fingers") - 0.05, -15, -0.3, {}))
    a(("pop", wt(6, "combs") - 0.05, -16, 0.3, {}))
    for i in range(8):
        a(("blip", wt(6, "shifts") + i * 0.16, -25, 0, {"f": 1400 + 120 * (i % 4), "d": 0.04}))
    a(("pop", wt(6, "gaps") - 0.1, -13, 0, {}))
    a(("glitch", wt(6, "electricity") - 0.05, -18, 0.3, {}))
    a(("sparkle", wt(6, "electricity"), -18, 0.3, {"d": 1.0, "count": 10, "seed": 33}))
    a(("boom", wt(6, "electricity") + 0.1, -15, 0, {}))
    # 7
    a(("boom", wt(7, "gravity") - 0.03, -11, 0, {}))
    a(("whoosh", wt(7, "pulls") - 0.3, -17, 0, {"d": 0.45}))
    for i in range(3):
        a(("pop", wt(7, "three") - 0.3 + i * 0.25, -14, -0.4 + i * 0.4, {}))
    a(("chime", wt(7, "match") - 0.1, -15, 0.3, {}))
    # 8
    a(("whoosh", wt(8, "tilt") - 0.2, -15, 0.3, {"d": 0.6}))
    a(("whoosh_rev", wt(8, "slides") - 0.35, -18, -0.3, {"d": 0.35}))
    a(("boom", wt(8, "flips") - 0.03, -10, 0, {}))
    a(("chime", wt(8, "flips"), -14, 0, {}))
    a(("sparkle", wt(8, "flips") + 0.05, -16, 0, {"d": 1.2, "count": 14, "seed": 34}))
    # 9
    a(("pop", wt(9, "steps") - 0.1, -13, 0, {}))
    for i in range(10):
        a(("blip", wt(9, "steps") - 0.3 + i / 2.6, -21, -0.3 if i % 2 else 0.3, {"f": 700 if i % 2 else 820, "d": 0.06}))
    a(("boom", wt(9, "bounce") - 0.05, -14, 0, {}))
    # 11
    a(("pop", wt(11, "remember") - 0.05, -13, 0, {}))
    a(("sparkle", wt(11, "remember") + 0.2, -18, 0, {"d": 1.0, "count": 10, "seed": 35}))
    return c
