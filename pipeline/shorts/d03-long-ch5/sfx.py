MUSIC = "B"
ARP = [0, 2, 1, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    B = TL["beats"]
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "myths") - 0.05, -14, 0, {}))
    for b in (2, 4, 7):
        a(("whoosh", B[b - 1]["scene_start"] + 0.02, -16, 0, {"d": 0.4}))
        a(("pop", B[b - 1]["scene_start"] + 0.15, -14, 0, {}))
    a(("buzzer", wt(3, "false") - 0.05, -15, 0, {}))
    a(("boom", wt(3, "false") - 0.03, -12, 0, {}))
    a(("glitch", wt(3, "off") - 0.05, -18, 0, {}))
    a(("pop", wt(3, "gone") - 0.1, -15, 0.3, {}))
    a(("buzzer", wt(5, "false") - 0.05, -16, 0, {}))
    a(("ding", wt(5, "centimetre") - 0.05, -18, 0.3, {"f": 1760.0, "d": 0.6}))
    a(("riser", wt(5, "inward") - 0.3, -20, 0, {"d": 0.8}))
    a(("pop", wt(6, "stand") - 0.1, -15, 0.3, {}))
    a(("chime", wt(6, "middle") - 0.05, -16, 0, {}))
    a(("boom", wt(8, "exactly") - 0.1, -13, 0, {}))
    a(("ding", wt(8, "walls") - 0.05, -18, -0.3, {"f": 1318.5, "d": 0.6}))
    for k in range(10):
        a(("glitch", wt(9, "spark") - 0.1 + k * 0.45, -24, (-0.4 if k % 2 else 0.4), {}))
    a(("pop", wt(9, "damage") - 0.1, -15, 0.3, {}))
    a(("boom", wt(9, "keep") - 0.05, -13, 0, {}))
    a(("chime", wt(9, "instructions") - 0.05, -17, 0, {}))
    a(("pop", wt(10, "close") - 0.2, -15, 0.4, {}))
    a(("ding", wt(10, "safety") - 0.05, -18, 0, {"f": 2093.0, "d": 0.6}))
    a(("whoosh_rev", wt(10, "fade") - 0.2, -18, 0, {"d": 0.6}))
    a(("boom", wt(10, "100") - 0.1, -12, 0, {}))
    a(("glitch", wt(11, "damaged") - 0.1, -19, -0.3, {}))
    a(("buzzer", wt(11, "door") - 0.05, -17, 0, {}))
    a(("riser", wt(12, "hotter") - 0.6, -20, 0, {"d": 0.6}))
    a(("pop", wt(12, "bubbling") - 0.1, -16, -0.3, {}))
    a(("boom", wt(12, "burst") - 0.03, -9, 0, {}))
    a(("whoosh", wt(12, "burst") - 0.05, -14, 0, {"d": 0.35}))
    a(("chime", wt(13, "hot") - 0.05, -17, 0, {}))
    return c
