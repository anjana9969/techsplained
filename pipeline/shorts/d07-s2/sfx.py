# Sound effects for a Short made on the PC by ts_make.py
MUSIC = 'C'
ARP = [0, 2, 3, 1]
CTA_BEAT = 6
CUTS = []
CUE = [(1, 'phone', 0, 'pop'), (1, 'talking', 0, 'ding'), (1, 'satellites', 0, 'pop'), (1, 'space', 0, 'pop'), (2, 'closer', 0, 'pop'), (3, 'satellites', 0, 'pop'), (3, 'broadcast', 0, 'ding'), (3, 'phone', 0, 'pop'), (4, 'billions', 0, 'pop'), (4, 'people', 0, 'ding'), (4, 'mobile', 0, 'pop'), (5, 'satellites', 0, 'pop'), (5, '20,000', 0, 'ding'), (5, 'ground', 0, 'pop'), (5, '20,000', 0, 'boom'), (5, 'satellites', 0, 'sparkle'), (7, 'time', 0, 'pop'), (7, 'someone', 0, 'ding'), (7, 'asks', 0, 'pop')]


def cues(wt, TL):
    c = []
    for beat, word, nth, kind in CUE:
        try:
            t = wt(beat, word, nth)
        except KeyError:
            continue
        if kind == 'pop':
            c.append(("pop", t - 0.1, -15, 0, {}))
        elif kind == 'ding':
            c.append(("ding", t - 0.05, -17, 0.3, {"f": 1568.0, "d": 0.6}))
        elif kind == 'boom':
            c.append(("riser", t - 0.45, -21, 0, {"d": 0.5}))
            c.append(("boom", t + 0.45, -13, 0, {}))
            c.append(("sparkle", t + 0.5, -18, 0, {"d": 0.9, "count": 9, "seed": 7}))
        elif kind == 'sparkle':
            c.append(("sparkle", t, -18, -0.2, {"d": 0.9, "count": 9, "seed": 8}))
            c.append(("chime", t - 0.05, -16, 0, {}))
    return c
