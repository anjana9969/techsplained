MUSIC = "D"
ARP = [0, 1, 3, 2]
CTA_BEAT = 11
CUTS = [(10, "it's", 0, -0.12)]


def cues(wt, TL):
    c = []
    a = c.append
    # 1 hook
    a(("pop", wt(1, "earbuds") - 0.05, -15, -0.4, {}))
    a(("pop", wt(1, "wi-fi") - 0.05, -15, 0.4, {}))
    a(("pop", wt(1, "speaker") - 0.05, -15, 0, {}))
    a(("riser", wt(1, "same") - 0.4, -20, 0, {"d": 0.6}))
    a(("whoosh", wt(1, "crash") - 0.3, -15, 0, {"d": 0.4}))
    a(("boom", wt(1, "crash") - 0.03, -10, 0, {}))
    a(("glitch", wt(1, "crash") + 0.05, -20, 0.3, {}))
    # 2 the bus
    a(("whoosh", wt(2, "picture") - 0.1, -15, 0.4, {"d": 0.6}))
    for i in range(10):
        a(("blip", wt(2, "chatting") - 0.3 + i * 0.11, -23, -0.6 + 0.13 * i, {"f": [1400, 2100, 1700, 2500, 1200][i % 5], "d": 0.04}))
    a(("pop", wt(2, "once") - 0.1, -13, 0, {}))
    # 3 question
    a(("pop", wt(3, "music") - 0.1, -15, -0.3, {}))
    a(("pop", wt(3, "squeeze") - 0.1, -13, 0.3, {}))
    # 4 79 channels
    a(("whoosh_rev", wt(4, "classic") - 0.3, -16, 0, {"d": 0.5}))
    a(("riser", wt(4, "band") - 0.2, -20, 0, {"d": 0.9}))
    a(("ding", wt(4, "79") + 0.2, -16, 0, {"f": 1760.0, "d": 0.7}))
    a(("pop", wt(4, "lanes") - 0.1, -15, 0, {}))
    a(("whoosh", wt(4, "road") - 0.3, -19, 0.4, {"d": 0.5}))
    # 5 hopping
    a(("pop", wt(5, "never") - 0.1, -15, 0, {}))
    for i in range(16):
        a(("blip", wt(5, "hops") + i * max(0.05, 0.22 - i * 0.012), -23, -0.6 + 0.08 * i, {"f": 1300 + 90 * i, "d": 0.03}))
    a(("boom", wt(5, "1,600") - 0.05, -12, 0, {}))
    a(("sparkle", wt(5, "1,600"), -18, 0, {"d": 1.0, "count": 10, "seed": 61}))
    # 6 same pattern, in step
    for i in range(6):
        a(("blip", wt(6, "same") + i * 0.31, -24, -0.4, {"f": 1900, "d": 0.03}))
        a(("blip", wt(6, "same") + i * 0.31, -24, 0.4, {"f": 1900, "d": 0.03}))
    a(("chime", wt(6, "together") - 0.05, -15, 0, {}))
    a(("ding", wt(6, "perfect") - 0.05, -17, 0, {"f": 2093.0, "d": 0.5}))
    # 7 busy lane, sent again
    a(("buzzer", wt(7, "busy") - 0.1, -20, 0.3, {}))
    a(("pop", wt(7, "tiny") - 0.1, -15, 0, {}))
    a(("boom", wt(7, "hit") - 0.08, -11, 0, {}))
    a(("glitch", wt(7, "hit"), -19, 0.2, {}))
    a(("chime", wt(7, "sends") - 0.05, -15, 0, {}))
    a(("ding", wt(7, "again") + 0.05, -17, 0.3, {"f": 1760.0, "d": 0.6}))
    # 8 adaptive hopping
    a(("riser", wt(8, "learns") - 0.3, -20, 0, {"d": 0.8}))
    a(("pop", wt(8, "wi-fi") - 0.1, -15, 0.3, {}))
    a(("whoosh", wt(8, "skips") - 0.3, -16, 0, {"d": 0.5}))
    a(("buzzer", wt(8, "skips") + 0.05, -22, 0, {}))
    a(("sparkle", wt(8, "them"), -18, 0, {"d": 0.9, "count": 9, "seed": 62}))
    # 9 the Viking king
    a(("pop", wt(9, "name") - 0.15, -14, 0, {}))
    a(("whoosh_rev", wt(9, "viking") - 0.35, -15, 0, {"d": 0.5}))
    a(("boom", wt(9, "viking") - 0.05, -13, 0, {}))
    a(("chime", wt(9, "harald") - 0.05, -15, 0, {}))
    a(("pop", wt(9, "united") - 0.1, -15, 0.3, {}))
    a(("ding", wt(9, "1,000") - 0.05, -16, 0, {"f": 1318.5, "d": 0.8}))
    # 10 runes
    a(("pop", wt(10, "look") - 0.1, -15, 0, {}))
    a(("riser", wt(10, "symbol") - 0.3, -21, 0, {"d": 0.5}))
    a(("whoosh", wt(10, "it's") - 0.2, -16, 0, {"d": 0.5}))
    a(("ding", wt(10, "h") - 0.05, -16, -0.4, {"f": 1318.5, "d": 0.6}))
    a(("ding", wt(10, "b") - 0.05, -16, 0.4, {"f": 1760.0, "d": 0.6}))
    a(("boom", wt(10, "runes") - 0.05, -12, 0, {}))
    a(("sparkle", wt(10, "runes"), -18, 0, {"d": 1.0, "count": 11, "seed": 63}))
    # 12 closer
    a(("pop", wt(12, "music") - 0.1, -15, 0, {}))
    a(("chime", wt(12, "remember") - 0.05, -18, 0, {}))
    return c
