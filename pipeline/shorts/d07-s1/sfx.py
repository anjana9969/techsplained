# Sound effects for a Short made on the PC by ts_make.py
MUSIC = 'B'
ARP = [0, 1, 3, 2]
CTA_BEAT = 11
CUTS = []
CUE = [(1, 'mosquito', 0, 'pop'), (1, 'flash', 0, 'ding'), (1, 'racket', 1, 'pop'), (1, 'spark', 0, 'ding'), (1, 'spark', 0, 'pop'), (2, 'bedtime', 0, 'pop'), (2, 'buzzing', 0, 'ding'), (2, 'button', 0, 'pop'), (2, 'swing', 0, 'ding'), (3, 'moment', 0, 'pop'), (3, 'touches', 0, 'ding'), (4, 'handle', 0, 'pop'), (4, 'battery', 0, 'ding'), (4, 'volts', 0, 'pop'), (4, 'circuit', 0, 'ding'), (4, 'boosts', 0, 'pop'), (4, 'thousands', 0, 'ding'), (5, 'waits', 0, 'pop'), (5, 'capacitor', 0, 'ding'), (5, 'tank', 0, 'pop'), (6, 'three', 0, 'pop'), (6, 'layers', 0, 'ding'), (6, 'gaps', 0, 'pop'), (6, 'middle', 0, 'ding'), (6, 'live', 0, 'pop'), (6, 'stop', 0, 'ding'), (7, 'touches', 0, 'pop'), (7, 'outer', 0, 'ding'), (7, 'once', 0, 'pop'), (7, 'bridges', 0, 'ding'), (7, 'rushes', 0, 'pop'), (8, 'fingers', 0, 'pop'), (8, 'away', 0, 'ding'), (8, 'squeeze', 0, 'pop'), (9, 'voltage', 0, 'pop'), (9, 'huge', 0, 'ding'), (9, 'tiny', 0, 'pop'), (10, 'never', 0, 'pop'), (10, 'touch', 0, 'ding'), (10, 'charged', 0, 'pop'), (11, 'subscribe', 0, 'pop'), (12, 'hear', 0, 'pop'), (12, 'buzzing', 0, 'ding')]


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
