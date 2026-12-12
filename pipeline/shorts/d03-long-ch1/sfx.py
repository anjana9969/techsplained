MUSIC = "A"
ARP = [0, 1, 2, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    c = []
    a = c.append
    a(("boom", wt(1, "chapter") - 0.03, -11, 0, {}))
    a(("pop", wt(1, "magnetron") - 0.05, -14, 0, {}))
    a(("pop", wt(2, "cooking") - 0.1, -16, -0.3, {}))
    a(("riser", wt(2, "waves") - 0.4, -20, 0.3, {"d": 0.5}))
    a(("ding", wt(2, "magnetron") - 0.05, -17, 0.4, {"f": 1760.0, "d": 0.7}))
    a(("riser", wt(3, "hot") - 0.4, -20, 0, {"d": 0.5}))
    for i in range(8):
        a(("blip", wt(3, "electrons") + i * 0.07, -26, -0.5 + i * 0.13, {"f": 2400 + 120 * i, "d": 0.03}))
    a(("pop", wt(4, "magnets") - 0.1, -14, -0.4, {}))
    a(("pop", wt(4, "magnets") + 0.05, -15, 0.4, {}))
    a(("whoosh", wt(4, "whirl") - 0.2, -15, 0, {"d": 0.6}))
    a(("whoosh", wt(4, "circles") - 0.2, -18, 0.3, {"d": 0.5}))
    a(("pop", wt(5, "chambers") - 0.1, -15, -0.3, {}))
    a(("chime", wt(5, "ring") - 0.05, -15, 0, {}))
    a(("pop", wt(5, "bottle") - 0.1, -15, -0.4, {}))
    a(("ding", wt(5, "whistles"), -19, -0.3, {"f": 1568.0, "d": 0.9}))
    a(("boom", wt(6, "microwaves:") - 0.05, -13, 0, {}))
    for i in range(12):
        a(("blip", wt(6, "2.45") + i * 0.09, -25, 0, {"f": 900 + 120 * i, "d": 0.03}))
    a(("boom", wt(6, "billion") + 0.25, -12, 0, {}))
    a(("pop", wt(6, "second") - 0.1, -15, 0.3, {}))
    a(("whoosh", wt(7, "carries") - 0.2, -17, 0.4, {"d": 0.6}))
    a(("ding", wt(7, "waveguide") - 0.05, -18, 0.2, {"f": 1318.5, "d": 0.6}))
    a(("pop", wt(7, "cooking") - 0.1, -15, -0.3, {}))
    for i in range(4):
        a(("blip", wt(8, "radar") + i * 0.6, -22, 0, {"f": 1800, "d": 0.12}))
    a(("boom", wt(8, "2") - 0.05, -13, 0, {}))
    a(("pop", wt(9, "percy") - 0.1, -16, -0.4, {}))
    a(("riser", wt(9, "melted") - 0.6, -20, 0.3, {"d": 0.6}))
    a(("pop", wt(9, "melted") - 0.05, -14, 0.3, {}))
    for i in range(6):
        a(("pop", wt(10, "popped") - 0.2 + i * 0.08, -18, -0.5 + 0.08 * i, {}))
    a(("boom", wt(10, "exploded") - 0.02, -9, 0.3, {}))
    a(("glitch", wt(10, "exploded"), -20, 0.3, {}))
    a(("riser", wt(11, "1.8") - 0.4, -20, -0.3, {"d": 0.5}))
    a(("boom", wt(11, "340") - 0.05, -12, 0, {}))
    for k in range(5):
        a(("pop", wt(11, "5") - 0.3 + k * 0.12, -16, -0.6 + 0.3 * k, {}))
    return c
