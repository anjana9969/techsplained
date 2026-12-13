MUSIC = "A"
ARP = [0, 2, 3, 1]
CTA_BEAT = 11
CUTS = [(2, "many", 1, -0.12), (7, "chip", 0, -0.3)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    # 1 hook
    a(("pop", wt(1, "cheap") - 0.15, -14, -0.4, {}))
    a(("chime", wt(1, "better") - 0.05, -16, -0.4, {}))
    a(("sparkle", wt(1, "better"), -19, -0.4, {"d": 0.9, "count": 9, "seed": 91}))
    a(("pop", wt(1, "expensive") - 0.2, -14, 0.4, {}))
    a(("boom", wt(1, "how") - 0.03, -10, 0, {}))
    # 2 wind-up vs quartz
    for i in range(8):
        a(("blip", wt(2, "springs") - 0.2 + i * 0.16, -25, -0.4 if i % 2 else 0.4, {"f": 1100 if i % 2 else 1400, "d": 0.03}))
    a(("pop", wt(2, "wheels") - 0.1, -15, 0.3, {}))
    a(("buzzer", wt(2, "drift") - 0.05, -20, 0, {}))
    a(("pop", wt(2, "quartz") - 0.1, -15, 0.3, {}))
    a(("ding", wt(2, "1") - 0.05, -16, 0, {"f": 1760.0, "d": 0.7}))
    # 3 question
    a(("pop", wt(3, "secret") - 0.25, -13, 0, {}))
    a(("pop", wt(3, "inside") - 0.1, -15, 0.4, {}))
    # 4 inside
    a(("whoosh_rev", B[3]["scene_start"] + 0.05, -16, 0, {"d": 0.5}))
    a(("sparkle", wt(4, "quartz"), -18, 0.3, {"d": 0.9, "count": 9, "seed": 92}))
    a(("ding", wt(4, "crystal") - 0.05, -18, 0.3, {"f": 2093.0, "d": 0.7}))
    a(("whoosh", wt(4, "tuning") - 0.45, -16, 0.2, {"d": 0.5}))
    a(("chime", wt(4, "fork") - 0.05, -17, 0, {}))
    # 5 piezo trick
    a(("pop", wt(5, "trick:") - 0.15, -14, 0, {}))
    a(("glitch", wt(5, "electricity") - 0.1, -22, -0.3, {}))
    a(("boom", wt(5, "bends") - 0.05, -13, 0, {}))
    a(("glitch", wt(5, "electricity", 1) - 0.1, -22, 0.3, {}))
    a(("whoosh_rev", wt(5, "back") - 0.3, -17, 0, {"d": 0.4}))
    a(("pop", wt(5, "back") - 0.02, -15, 0, {}))
    # 6 vibrates 32,768 times a second
    for i in range(10):
        a(("blip", wt(6, "flipping") + i * 0.125, -25, -0.4 if i % 2 else 0.4, {"f": 2400 if i % 2 else 2000, "d": 0.025}))
    a(("riser", wt(6, "vibrates") - 0.2, -20, 0, {"d": 0.7}))
    for i in range(14):
        a(("blip", wt(6, "32,768") + i * 0.17, -25, 0, {"f": 900 + 110 * i, "d": 0.03}))
    a(("boom", wt(6, "times") + 0.25, -11, 0, {}))
    a(("chime", wt(6, "times") + 0.28, -16, 0, {}))
    # 7 too fast / the chip
    a(("whoosh", wt(7, "far") - 0.3, -15, 0, {"d": 0.6}))
    a(("buzzer", wt(7, "fast") - 0.05, -20, 0, {}))
    a(("pop", wt(7, "chip") - 0.2, -13, 0, {}))
    a(("ding", wt(7, "half") - 0.05, -17, 0, {"f": 1568.0, "d": 0.6}))
    # 8 halving fifteen times
    t0, t1 = wt(8, "halve") - 0.1, wt(8, "1")
    for i in range(15):
        a(("blip", t0 + (i + 1) * (t1 - t0) / 15, -22, -0.5 + i / 14, {"f": 2600 - 110 * i, "d": 0.035}))
    a(("boom", t1 - 0.02, -10, 0, {}))
    a(("sparkle", t1, -17, 0, {"d": 1.0, "count": 12, "seed": 93}))
    a(("ding", wt(8, "tick") - 0.05, -14, 0, {"f": 1318.5, "d": 0.5}))
    a(("chime", wt(8, "second") - 0.05, -16, 0, {}))
    # 9 motor: a tick every second
    s9 = B[8]["scene_start"]
    for k in range(5):
        tk = s9 + k + 0.4
        if tk < B[8]["scene_end"]:
            a(("blip", tk, -16, 0.3, {"f": 900, "d": 0.05}))
    a(("pop", wt(9, "motor") - 0.1, -15, -0.3, {}))
    a(("pop", wt(9, "jumps") - 0.1, -14, 0.3, {}))
    # 10 try it: ticks
    s10 = B[9]["scene_start"]
    for k in range(9):
        tk = s10 + k + (1 - ((s10 + 3) % 1))
        if tk < B[9]["scene_end"] - 0.1:
            a(("blip", tk, -17, 0.2, {"f": 1000, "d": 0.05}))
    a(("pop", wt(10, "look") - 0.1, -15, 0, {}))
    a(("chime", wt(10, "inside") - 0.05, -15, 0, {}))
    a(("sparkle", wt(10, "inside"), -18, 0, {"d": 1.0, "count": 10, "seed": 94}))
    # 12 closer
    a(("pop", wt(12, "cheap") - 0.1, -15, -0.3, {}))
    a(("chime", wt(12, "remember") - 0.05, -18, 0, {}))
    return c
