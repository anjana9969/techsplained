MUSIC = "A"
ARP = [0, 2, 1, 3]
CTA_BEAT = 10
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "secret") - 0.03, -10, 0, {}))
    a(("pop", wt(1, "secret"), -14, 0, {}))
    a(("pop", wt(1, "lines") + 0.05, -16, 0.4, {}))
    a(("whoosh", B[1]["scene_start"] - 0.1, -17, -0.4, {"d": 0.5}))
    a(("blip", wt(2, "beep") - 0.02, -8, 0, {"f": 2800, "d": 0.18}))
    a(("boom", wt(2, "beep") - 0.03, -14, 0, {}))
    a(("chime", wt(2, "price") - 0.1, -14, 0, {}))
    a(("pop", wt(2, "bag") - 0.15, -16, 0.4, {}))
    a(("pop", wt(3, "price") - 0.15, -13, 0, {}))
    a(("pop", wt(4, "number") - 0.15, -13, 0, {}))
    a(("sparkle", wt(4, "widths"), -19, -0.3, {"d": 0.8, "count": 8, "seed": 41}))
    a(("pop", wt(4, "gaps") - 0.05, -16, 0.3, {}))
    for i in range(12):
        a(("blip", wt(4, "digits") + i * 0.25, -25, -0.5 + i * 0.09, {"f": 1500 + 120 * (i % 5), "d": 0.03}))
    a(("boom", wt(5, "only") - 0.05, -12, 0, {}))
    a(("pop", wt(5, "numbers") - 0.1, -15, -0.3, {}))
    a(("riser", wt(6, "red") - 0.4, -21, 0, {"d": 0.4}))
    for i in range(24):
        a(("blip", wt(6, "brightly") - 0.4 + i * 0.18, -27, -0.6 + (i % 7) * 0.2, {"f": 2600 if i % 2 else 900, "d": 0.025}))
    a(("pop", wt(6, "brightly") - 0.05, -17, -0.4, {}))
    a(("pop", wt(6, "hardly") - 0.05, -17, 0.4, {}))
    a(("chime", wt(6, "pattern") + 0.6, -16, 0, {}))
    for k, w in enumerate(["then", "looks", "product,"]):
        a(("pop", wt(7, w.strip(",")) - 0.15, -14, -0.3 + 0.3 * k, {}))
    a(("ding", wt(7, "price") - 0.05, -19, 0.3, {"f": 2093.0, "d": 0.8}))
    a(("boom", wt(8, "twist:") - 0.03, -11, 0, {}))
    a(("buzzer", wt(8, "isn't") - 0.05, -17, 0.3, {}))
    a(("sparkle", wt(8, "number"), -18, 0, {"d": 1.0, "count": 10, "seed": 42}))
    for i in range(10):
        a(("blip", wt(9, "first") - 0.3 + i * 0.12, -24, 0, {"f": 1200 + 90 * i, "d": 0.03}))
    a(("boom", wt(9, "1974") + 0.15, -12, 0, {}))
    a(("pop", wt(9, "gum") - 0.1, -14, 0, {}))
    a(("blip", wt(11, "beep") - 0.02, -10, 0, {"f": 2800, "d": 0.18}))
    a(("pop", wt(11, "remember") - 0.05, -14, 0, {}))
    return c
