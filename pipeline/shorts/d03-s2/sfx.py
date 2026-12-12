MUSIC = "C"
ARP = [0, 2, 1, 3]
CTA_BEAT = 10
CUTS = [(6, "each", 0, -0.12), (6, "so", 0, -0.12), (9, "when", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    # 1 hook
    a(("pop", wt(1, "see") - 0.08, -15, 0.4, {}))
    a(("chime", wt(1, "door") - 0.05, -18, 0, {}))
    a(("riser", wt(1, "can't") - 0.3, -21, 0, {"d": 0.5}))
    a(("boom", wt(1, "out") - 0.03, -11, 0, {}))
    # 2 moment
    a(("whoosh", wt(2, "invisible") - 0.3, -18, -0.3, {"d": 0.45}))
    a(("pop", wt(2, "invisible") - 0.05, -15, 0, {}))
    a(("sparkle", wt(2, "soup"), -20, 0.2, {"d": 0.8, "count": 7, "seed": 21}))
    a(("ding", wt(2, "thin") - 0.05, -18, -0.3, {"f": 1760.0, "d": 0.6}))
    a(("pop", wt(2, "you") - 0.1, -15, 0.4, {}))
    # 3 question
    a(("pop", wt(3, "light") - 0.08, -15, -0.4, {}))
    a(("pop", wt(3, "microwaves") - 0.3, -13, 0, {}))
    # 4 inside look
    a(("whoosh_rev", wt(4, "look") - 0.3, -16, 0, {"d": 0.5}))
    a(("ding", wt(4, "metal") - 0.05, -18, 0.3, {"f": 1318.5, "d": 0.6}))
    a(("sparkle", wt(4, "holes"), -19, -0.2, {"d": 0.9, "count": 9, "seed": 22}))
    a(("pop", wt(4, "millimetre") - 0.2, -15, -0.3, {}))
    # 5 twist
    a(("boom", wt(5, "holes") - 0.05, -12, 0, {}))
    a(("buzzer", wt(5, "terrible") - 0.05, -18, 0.2, {}))
    # 6 clue
    a(("boom", wt(6, "big") - 0.03, -11, 0, {}))
    for i in range(6):
        a(("blip", wt(6, "each") + 0.1 + i * 0.09, -25, -0.5 + i * 0.2, {"f": 1200 + 150 * i, "d": 0.03}))
    a(("pop", wt(6, "12") - 0.05, -14, -0.3, {}))
    a(("pop", wt(6, "100") - 0.5, -16, 0.3, {}))
    a(("chime", wt(6, "100") + 0.05, -16, 0.2, {}))
    a(("boom", wt(6, "wall") - 0.03, -11, 0, {}))
    a(("pop", wt(6, "wall") - 0.15, -16, 0.4, {}))
    # 7 decision
    a(("sparkle", wt(7, "light"), -18, 0.3, {"d": 1.2, "count": 12, "seed": 23}))
    a(("pop", wt(7, "smaller") - 0.08, -15, 0.3, {}))
    a(("whoosh", wt(7, "through") - 0.25, -18, 0.5, {"d": 0.4}))
    a(("chime", wt(7, "watch") - 0.05, -16, 0, {}))
    # 8 payoff
    a(("pop", wt(8, "wall") - 0.2, -13, -0.4, {}))
    a(("pop", wt(8, "window") - 0.2, -13, 0.4, {}))
    a(("boom", wt(8, "same") - 0.05, -13, 0, {}))
    a(("ding", wt(8, "same") + 0.05, -18, 0, {"f": 2093.0, "d": 0.8}))
    # 9 surprise
    a(("whoosh", B[8]["scene_start"] + 0.05, -15, -0.5, {"d": 0.8}))
    a(("pop", wt(9, "trick") - 0.1, -15, 0, {}))
    a(("boom", wt(9, "lightning") - 0.02, -8, 0.3, {}))
    a(("glitch", wt(9, "lightning"), -20, 0.3, {}))
    for i in range(10):
        a(("blip", wt(9, "electricity") + i * 0.11, -25, 0.5 - i * 0.1, {"f": 2200 - 100 * i, "d": 0.03}))
    a(("glitch", wt(9, "skin") - 0.05, -22, -0.4, {}))
    a(("chime", wt(9, "safe") - 0.05, -15, 0, {}))
    # 11 closer
    a(("pop", wt(11, "peek") - 0.08, -15, 0.4, {}))
    a(("chime", wt(11, "remember") - 0.05, -18, 0, {}))
    return c
