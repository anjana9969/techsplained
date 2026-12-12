MUSIC = "D"
ARP = [0, 2, 1, 3]
CTA_BEAT = 11
CUTS = [(7, "as", 0, -0.12), (8, "the", 2, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    # 1 hook
    a(("boom", wt(1, "boil") - 0.05, -12, 0, {}))
    a(("sparkle", wt(1, "boil"), -20, 0, {"d": 0.8, "count": 8, "seed": 71}))
    a(("ding", wt(1, "cooler") - 0.05, -18, -0.4, {"f": 1760.0, "d": 0.6}))
    a(("boom", wt(1, "how") - 0.03, -10, 0, {}))
    # 2 moment
    a(("blip", B[1]["scene_start"] + 0.2, -18, 0.4, {"f": 2600, "d": 0.08}))
    a(("buzzer", wt(2, "nothing") + 0.2, -22, 0, {}))
    a(("whoosh_rev", wt(2, "pan") - 0.35, -16, 0, {"d": 0.4}))
    a(("boom", wt(2, "pan") - 0.03, -14, 0, {}))
    a(("riser", wt(2, "hot") - 0.4, -20, 0, {"d": 0.5}))
    a(("boom", wt(2, "fast") - 0.05, -12, 0, {}))
    # 3 question
    a(("pop", wt(3, "hiding") - 0.25, -13, 0, {}))
    a(("pop", wt(3, "glass") - 0.1, -15, 0.4, {}))
    # 4 inside
    a(("riser", wt(4, "coil") - 0.5, -20, 0, {"d": 0.5}))
    a(("sparkle", wt(4, "coil"), -18, 0, {"d": 0.9, "count": 9, "seed": 72}))
    a(("ding", wt(4, "copper") - 0.05, -18, 0.4, {"f": 1318.5, "d": 0.6}))
    for i in range(12):
        a(("blip", wt(4, "back") + i * 0.12, -25, -0.5 if i % 2 else 0.5, {"f": 1700 if i % 2 else 1300, "d": 0.03}))
    a(("chime", wt(4, "thousands") - 0.05, -17, 0, {}))
    # 5 field
    a(("whoosh", wt(5, "magnetic") - 0.3, -16, 0, {"d": 0.5}))
    for i in range(4):
        a(("pop", wt(5, "flipping") + i * 0.45, -18, -0.4 if i % 2 else 0.4, {}))
    # 6 twist
    a(("boom", wt(6, "isn't") - 0.25, -11, 0, {}))
    a(("buzzer", wt(6, "hot") - 0.1, -19, 0.2, {}))
    # 7 clue
    a(("pop", wt(7, "iron") - 0.1, -15, -0.4, {}))
    a(("whoosh", wt(7, "swirling") - 0.4, -16, 0.3, {"d": 0.5}))
    a(("sparkle", wt(7, "swirling"), -18, 0.3, {"d": 1.0, "count": 10, "seed": 73}))
    a(("riser", wt(7, "heat") - 0.5, -19, 0, {"d": 0.5}))
    a(("boom", wt(7, "heat") - 0.03, -11, 0, {}))
    # 8 decision
    a(("chime", wt(8, "heater") - 0.05, -15, 0, {}))
    a(("pop", wt(8, "warms") - 0.1, -15, 0.4, {}))
    a(("buzzer", wt(8, "still") - 0.05, -20, 0, {}))
    # 9 payoff
    a(("pop", wt(9, "starts") - 0.3, -14, -0.4, {}))
    a(("pop", wt(9, "starts") + 0.2, -14, 0.4, {}))
    a(("ding", wt(9, "wasted") - 0.05, -18, 0, {"f": 2093.0, "d": 0.6}))
    a(("boom", wt(9, "faster") - 0.05, -12, 0, {}))
    a(("sparkle", wt(9, "faster"), -17, -0.3, {"d": 1.0, "count": 12, "seed": 74}))
    # 10 surprise
    a(("pop", wt(10, "test") - 0.1, -14, 0, {}))
    a(("whoosh", wt(10, "magnet") - 0.2, -17, -0.5, {"d": 0.45}))
    a(("blip", wt(10, "sticks") + 0.1, -10, -0.3, {"f": 900, "d": 0.06}))
    a(("chime", wt(10, "sticks") + 0.15, -16, -0.3, {}))
    a(("whoosh_rev", wt(10, "won't") - 0.3, -18, 0.4, {"d": 0.4}))
    a(("buzzer", wt(10, "won't") - 0.05, -18, 0.4, {}))
    # 12 closer
    a(("pop", wt(12, "boiling") - 0.1, -15, 0, {}))
    a(("chime", wt(12, "remember") - 0.05, -18, 0, {}))
    return c
