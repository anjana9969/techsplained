MUSIC = "A"
ARP = [0, 1, 2, 3]
CTA_BEAT = 11
CUTS = [(4, "infrared", 0, -0.45), (7, "thousands", 0, -0.35), (7, "every", 1, -0.3)]


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "secret") - 0.02, -9, 0, {}))
    a(("sparkle", wt(1, "never"), -20, 0.3, {"d": 1.0, "count": 9, "seed": 1}))
    a(("pop", wt(1, "never") - 0.05, -14, 0, {}))
    a(("blip", 0.25, -18, 0, {"f": 2400, "d": 0.04}))
    a(("blip", wt(2, "press") - 0.08, -16, -0.4, {"f": 2400, "d": 0.04}))
    a(("glitch", wt(2, "press") + 0.35, -17, 0, {}))
    a(("sparkle", wt(2, "obeys"), -20, 0, {"d": 0.8, "count": 8, "seed": 4}))
    a(("boom", wt(2, "wire") - 0.05, -14, 0, {}))
    a(("boom", wt(2, "touch") - 0.05, -14, 0, {}))
    a(("pop", B[2]["scene_start"] + 0.08, -13, 0, {}))
    a(("pop", wt(3, "air") - 0.2, -15, 0.4, {}))
    a(("riser", wt(4, "open") - 0.45, -20, 0, {"d": 0.5}))
    a(("boom", wt(4, "open") - 0.05, -13, 0, {}))
    a(("pop", wt(4, "open") + 0.5, -18, -0.4, {}))
    a(("pop", wt(4, "open") + 0.8, -18, 0.4, {}))
    a(("sparkle", wt(4, "infrared") - 0.3, -17, 0, {"d": 1.2, "count": 12, "seed": 6}))
    a(("pop", B[4]["scene_start"] + 0.5, -17, 0, {}))
    a(("buzzer", wt(5, "cannot") - 0.1, -22, 0, {}))
    a(("pop", wt(6, "volume") - 0.08, -14, -0.3, {}))
    a(("pop", wt(6, "channel") - 0.08, -14, 0.3, {}))
    tb = wt(7, "blinks") - 0.6
    k = 0
    while tb + k / 9 < wt(7, "thousands") - 0.4:
        if k % 2 == 0:
            a(("blip", tb + k / 9, -22, 0, {"f": 3000, "d": 0.03}))
        k += 1
    a(("pop", wt(7, "blinks") - 0.05, -14, 0, {}))
    t0 = wt(7, "secret") - 0.1
    i = 0
    while t0 + i * 0.12 < wt(7, "secret") + 0.9:
        a(("blip", t0 + i * 0.12, -24, 0, {"f": 1900 if i % 3 else 2500, "d": 0.04 if i % 2 else 0.09}))
        i += 1
    a(("boom", wt(7, "morse") - 0.08, -16, 0, {}))
    for i in range(3):
        a(("pop", wt(7, "every", 1) - 0.25 + i * 0.3, -16, (i - 1) * 0.4, {}))
    a(("ding", wt(8, "sensor") + 0.1, -20, 0.3, {"f": 1760.0, "d": 1.1}))
    for i in range(8):
        a(("blip", wt(8, "decodes") - 0.15 + i * 0.075, -22, 0, {"f": 1500 + 300 * (i % 2), "d": 0.035}))
    a(("chime", wt(8, "exactly") + 0.6, -14, 0, {}))
    a(("sparkle", wt(8, "exactly") + 0.65, -18, 0, {"d": 1.4, "count": 14, "seed": 8}))
    a(("whoosh_rev", wt(9, "cushion") - 0.35, -16, 0, {"d": 0.35}))
    a(("boom", wt(9, "cushion") + 0.08, -7, 0, {}))
    a(("buzzer", wt(9, "dead") - 0.1, -16, 0, {}))
    a(("whoosh", wt(9, "light") - 0.3, -16, 0, {"d": 0.4}))
    a(("chime", wt(9, "reach") - 0.1, -15, 0, {}))
    a(("pop", wt(10, "proof") - 0.05, -13, 0, {}))
    a(("ding", wt(10, "camera") - 0.05, -22, 0.4, {"f": 2093.0, "d": 1.1}))
    a(("shutter", wt(10, "press") + 0.05, -12, 0, {}))
    a(("sparkle", wt(10, "press") + 0.15, -16, 0, {"d": 1.6, "count": 16, "seed": 9}))
    a(("boom", wt(10, "see") - 0.05, -14, 0, {}))
    a(("pop", wt(12, "remember") - 0.05, -13, 0, {}))
    a(("sparkle", wt(12, "remember") + 0.2, -18, 0, {"d": 1.0, "count": 10, "seed": 12}))
    return c
