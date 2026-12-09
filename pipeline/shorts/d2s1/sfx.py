MUSIC = "C"
ARP = [0, 1, 2, 3, 2, 1]
CTA_BEAT = 10
CUTS = [(4, "every", 0, -0.3), (7, "then", 0, -0.3)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    # 1
    a(("riser", wt(1, "sprayed") - 0.5, -20, 0.3, {"d": 0.5}))
    a(("sparkle", wt(1, "sprayed") - 0.1, -15, 0.2, {"d": 1.6, "count": 22, "seed": 21}))
    a(("pop", wt(1, "30,000") - 0.05, -12, 0, {}))
    a(("boom", wt(1, "single") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "single") + 0.12, -16, -0.4, {}))
    # 2
    a(("blip", wt(2, "off") - 0.1, -14, 0, {"f": 900, "d": 0.06}))
    a(("boom", wt(2, "off") - 0.02, -14, 0, {}))
    a(("whoosh", wt(2, "pick") - 0.45, -16, 0, {"d": 0.5}))
    a(("blip", wt(2, "unlocks") - 0.1, -16, 0, {"f": 2400, "d": 0.05}))
    a(("chime", wt(2, "instantly") - 0.05, -14, 0, {}))
    a(("sparkle", wt(2, "instantly"), -19, 0.3, {"d": 1.0, "count": 9, "seed": 22}))
    a(("ding", wt(2, "darkness") - 0.1, -21, -0.4, {"f": 1046.5, "d": 1.2}))
    # 3
    a(("pop", wt(3, "cameras") - 0.1, -15, -0.3, {}))
    a(("ding", wt(3, "light") - 0.1, -20, 0.3, {"f": 1760.0, "d": 0.8}))
    a(("whoosh_rev", wt(3, "so") - 0.3, -18, 0.3, {"d": 0.35}))
    a(("glitch", wt(3, "so") - 0.05, -21, 0, {}))
    a(("pop", wt(3, "see") - 0.2, -13, 0, {}))
    # 4
    a(("riser", wt(4, "above") - 0.3, -20, 0, {"d": 0.7}))
    a(("boom", wt(4, "projector") - 0.05, -12, 0, {}))
    a(("sparkle", wt(4, "projector"), -19, -0.3, {"d": 0.9, "count": 9, "seed": 23}))
    a(("riser", wt(4, "sprays") - 0.5, -21, 0.3, {"d": 0.5}))
    a(("sparkle", wt(4, "sprays") - 0.2, -15, 0, {"d": 1.6, "count": 24, "seed": 24}))
    a(("pop", wt(4, "30,000") - 0.05, -14, 0, {}))
    a(("pop", wt(4, "infrared") - 0.1, -15, 0.4, {}))
    # 5
    for i in range(6):
        a(("blip", B[4]["scene_start"] + 0.05 + i * 0.07, -24, -0.5 + i * 0.2, {"f": 2200 + 150 * i, "d": 0.03}))
    a(("pop", wt(5, "just") - 0.15, -13, 0, {}))
    a(("pop", wt(5, "dots", 1) - 0.1, -14, 0.3, {}))
    # 6
    a(("whoosh", wt(6, "flat") - 0.4, -17, -0.3, {"d": 0.45}))
    a(("ding", wt(6, "neat") - 0.05, -18, 0.4, {"f": 2093.0, "d": 0.8}))
    a(("whoosh", wt(6, "face") - 0.45, -17, 0.3, {"d": 0.45}))
    a(("sparkle", wt(6, "bend") - 0.2, -17, 0, {"d": 1.0, "count": 12, "seed": 25}))
    a(("pop", wt(6, "nose") - 0.08, -14, 0, {}))
    a(("pop", wt(6, "cheeks") - 0.08, -16, -0.4, {}))
    a(("pop", wt(6, "chin") - 0.08, -16, 0.4, {}))
    # 7
    a(("ding", wt(7, "camera") - 0.05, -19, 0.4, {"f": 1760.0, "d": 1.0}))
    for i in range(10):
        a(("blip", wt(7, "reads") + i * 0.1, -25, 0, {"f": 1500 + 100 * (i % 3), "d": 0.03}))
    a(("boom", wt(7, "3d") - 0.05, -13, 0, {}))
    a(("sparkle", wt(7, "3d"), -18, 0, {"d": 1.2, "count": 12, "seed": 26}))
    for i in range(12):
        a(("blip", wt(7, "checks") - 0.1 + i * 0.12, -25, -0.5 + (i % 5) * 0.25, {"f": 1900 if i % 2 else 2500, "d": 0.03}))
    a(("chime", wt(7, "saved") - 0.05, -15, 0.3, {}))
    # 8
    a(("riser", wt(8, "match") - 0.5, -18, 0, {"d": 0.6}))
    a(("pop", wt(8, "match") - 0.05, -14, 0, {}))
    a(("boom", wt(8, "click") - 0.03, -9, 0, {}))
    a(("blip", wt(8, "click") - 0.02, -12, 0, {"f": 3000, "d": 0.04}))
    a(("chime", wt(8, "unlocked") - 0.05, -13, 0, {}))
    a(("sparkle", wt(8, "unlocked"), -16, 0, {"d": 1.4, "count": 14, "seed": 27}))
    a(("ding", wt(8, "dark") - 0.05, -21, 0.4, {"f": 1046.5, "d": 1.0}))
    # 9
    a(("whoosh", wt(9, "photo") - 0.5, -16, -0.4, {"d": 0.5}))
    a(("sparkle", wt(9, "photo") + 0.1, -21, 0, {"d": 0.8, "count": 8, "seed": 28}))
    a(("buzzer", wt(9, "can't") - 0.1, -17, 0, {}))
    a(("boom", wt(9, "can't") - 0.03, -12, 0, {}))
    a(("pop", wt(9, "no") - 0.15, -14, 0.3, {}))
    a(("buzzer", wt(9, "nose") - 0.05, -22, 0.3, {}))
    # 11
    a(("pop", wt(11, "remember") - 0.05, -13, 0, {}))
    a(("sparkle", wt(11, "remember") + 0.2, -18, 0, {"d": 1.0, "count": 10, "seed": 29}))
    return c
