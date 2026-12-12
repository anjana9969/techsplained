MUSIC = "C"
ARP = [0, 1, 3, 2]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "spinning") - 0.05, -14, 0, {}))
    a(("pop", wt(2, "boiling") - 0.2, -14, -0.4, {}))
    a(("pop", wt(2, "cold") - 0.2, -14, 0.4, {}))
    a(("whoosh", wt(3, "bounce") - 0.2, -17, -0.4, {"d": 0.45}))
    a(("ding", wt(3, "walls") - 0.05, -19, 0, {"f": 1318.5, "d": 0.5}))
    a(("boom", wt(3, "other") - 0.05, -13, 0, {}))
    a(("chime", wt(4, "add") - 0.05, -17, -0.3, {}))
    a(("boom", wt(4, "hot") - 0.05, -13, 0, {}))
    a(("whoosh_rev", wt(4, "cancel") - 0.3, -18, 0.3, {"d": 0.45}))
    a(("pop", wt(4, "cold") - 0.1, -15, 0.3, {}))
    a(("pop", wt(5, "stay") - 0.1, -15, 0.3, {}))
    a(("boom", wt(5, "same") - 0.05, -13, 0, {}))
    a(("whoosh", wt(6, "moves") - 0.3, -17, 0, {"d": 0.8}))
    a(("pop", wt(6, "every") - 0.1, -15, -0.3, {}))
    a(("chime", wt(6, "out") - 0.05, -16, 0, {}))
    a(("sparkle", wt(7, "see"), -18, 0, {"d": 0.9, "count": 9, "seed": 61}))
    a(("pop", wt(8, "adult's") - 0.1, -15, 0, {}))
    a(("buzzer", wt(8, "stop") - 0.05, -20, 0, {}))
    a(("riser", wt(8, "melt") - 0.5, -20, 0, {"d": 0.6}))
    a(("pop", wt(9, "melted") - 0.1, -15, 0, {}))
    a(("ding", wt(9, "6") - 0.05, -17, 0, {"f": 1760.0, "d": 0.7}))
    a(("pop", wt(10, "half") - 0.1, -15, -0.3, {}))
    a(("chime", wt(10, "whole") - 0.05, -16, 0.3, {}))
    a(("pop", wt(11, "2.45") - 0.15, -14, 0, {}))
    a(("pop", wt(11, "multiply") - 0.15, -14, 0, {}))
    for i in range(12):
        a(("blip", wt(11, "300,000") - 0.4 + i * 0.07, -25, 0, {"f": 900 + 130 * i, "d": 0.03}))
    a(("boom", wt(11, "300,000") + 0.35, -11, 0, {}))
    a(("boom", wt(12, "speed") - 0.1, -12, 0, {}))
    a(("sparkle", wt(12, "chocolate"), -16, 0, {"d": 1.2, "count": 14, "seed": 62}))
    a(("chime", wt(12, "chocolate") - 0.05, -15, 0, {}))
    for k, w in enumerate(["stir", "stand", "spread"]):
        a(("pop", wt(13, w) - 0.15, -14, -0.3 + 0.3 * k, {}))
    return c
