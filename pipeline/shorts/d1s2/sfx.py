MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = 11
# sub-cuts inside scenes (beat, word, nth, offset)
CUTS = [(2, "your", 1, -0.3), (4, "with", 0, -0.3), (8, "so", 0, -0.3)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    # game of catch pings in the hook and the closer
    for k in range(40):
        tk = k / 1.6
        if tk < B[0]["scene_end"] or tk >= B[11]["scene_start"]:
            if tk < TL["duration"] - 0.1:
                a(("ding", tk, -27, 0.35 if k % 2 else -0.35, {"f": 2093.0 if k % 2 else 1568.0, "d": 0.35}))
    a(("boom", wt(1, "secret") - 0.02, -9, 0, {}))
    a(("pop", wt(1, "secret"), -14, 0, {}))
    a(("sparkle", wt(1, "catch"), -20, 0.3, {"d": 1.0, "count": 9, "seed": 1}))
    a(("pop", wt(1, "face") - 0.05, -13, 0, {}))
    # 2
    a(("riser", wt(2, "ear") - 0.7, -21, 0, {"d": 0.6}))
    a(("blip", wt(2, "lift") - 0.05, -20, 0, {"f": 2400, "d": 0.04}))
    a(("glitch", wt(2, "black") - 0.04, -17, 0, {}))
    a(("boom", wt(2, "black") - 0.02, -13, 0, {}))
    a(("whoosh_rev", wt(2, "your", 1) - 0.35, -18, 0.4, {"d": 0.35}))
    for i, d in enumerate([0, 0.18, 0.36]):
        a(("blip", wt(2, "squashes") + d, -19, 0.2, {"f": 1500 + 200 * i, "d": 0.05}))
    for i in range(3):
        a(("buzzer", wt(2, "nothing") - 0.1 + i * 0.08, -25, 0, {}))
    a(("boom", wt(2, "pressed") - 0.05, -12, 0, {}))
    # 3
    a(("pop", B[2]["scene_start"] + 0.08, -13, 0, {}))
    a(("pop", wt(3, "there") - 0.2, -15, 0.4, {}))
    # 4
    a(("riser", wt(4, "top") - 0.5, -20, 0, {"d": 0.5}))
    a(("boom", wt(4, "top") - 0.03, -14, 0, {}))
    a(("sparkle", wt(4, "hiding") - 0.1, -19, 0, {"d": 1.0, "count": 10, "seed": 5}))
    a(("ding", wt(4, "sensor") - 0.05, -20, 0.3, {"f": 1760.0, "d": 1.1}))
    a(("sparkle", wt(4, "light") - 0.2, -17, 0, {"d": 1.2, "count": 12, "seed": 6}))
    a(("pop", wt(4, "infrared") - 0.1, -16, -0.3, {}))
    # 5
    for i in range(10):
        a(("blip", B[4]["scene_start"] + 0.1 + i * 0.11, -25, -0.5 + i * 0.1, {"f": 2600 if i % 2 else 2000, "d": 0.03}))
    a(("pop", wt(5, "same") - 0.1, -13, 0, {}))
    a(("pop", wt(5, "invisible") - 0.05, -16, 0.2, {}))
    a(("ding", wt(5, "remote") - 0.05, -20, -0.4, {"f": 2093.0, "d": 1.1}))
    # 6
    a(("pop", wt(6, "nothing's") - 0.05, -14, -0.2, {}))
    a(("whoosh", wt(6, "flies") - 0.3, -15, -0.6, {"d": 0.6}))
    a(("boom", wt(6, "never") - 0.05, -13, 0, {}))
    # 7
    a(("whoosh", wt(7, "bring") - 0.3, -16, -0.4, {"d": 0.45}))
    a(("pop", wt(7, "close") - 0.05, -15, 0, {}))
    a(("boom", wt(7, "bounces") - 0.02, -14, 0, {}))
    a(("sparkle", wt(7, "bounces"), -18, -0.2, {"d": 0.9, "count": 9, "seed": 7}))
    a(("chime", wt(7, "detector") - 0.05, -15, 0.3, {}))
    # 8
    a(("riser", wt(8, "lots") - 0.1, -20, 0, {"d": 2.4}))
    a(("boom", wt(8, "close") - 0.05, -11, 0, {}))
    a(("glitch", wt(8, "off") - 0.05, -17, 0, {}))
    a(("boom", wt(8, "off") - 0.03, -13, 0, {}))
    a(("whoosh_rev", wt(8, "cheek") - 0.45, -18, 0.4, {"d": 0.35}))
    for i in range(3):
        a(("buzzer", wt(8, "can't") - 0.15 + i * 0.07, -25, 0, {}))
    a(("pop", wt(8, "thing") - 0.05, -15, 0.3, {}))
    # 9
    a(("whoosh", wt(9, "away") - 0.4, -16, 0.4, {"d": 0.45}))
    a(("buzzer", wt(9, "disappears") - 0.1, -21, 0, {}))
    a(("chime", wt(9, "wakes") - 0.05, -14, 0, {}))
    a(("sparkle", wt(9, "wakes"), -18, 0.2, {"d": 1.2, "count": 12, "seed": 8}))
    # 10
    a(("pop", wt(10, "try") - 0.05, -13, -0.3, {}))
    a(("whoosh", wt(10, "cover") - 0.2, -17, 0.4, {"d": 0.5}))
    a(("blip", wt(10, "finger") + 0.1, -16, 0, {"f": 1800, "d": 0.05}))
    a(("ding", wt(10, "cover") + 0.3, -21, -0.3, {"f": 2093.0, "d": 0.8}))
    a(("glitch", wt(10, "dark") - 0.25, -19, 0, {}))
    a(("boom", wt(10, "dark") - 0.03, -12, 0, {}))
    a(("sparkle", wt(10, "dark") + 0.05, -18, 0.3, {"d": 1.0, "count": 10, "seed": 9}))
    # 12
    a(("pop", wt(12, "remember") - 0.05, -13, 0, {}))
    a(("sparkle", wt(12, "remember") + 0.2, -18, 0, {"d": 1.0, "count": 10, "seed": 12}))
    return c
