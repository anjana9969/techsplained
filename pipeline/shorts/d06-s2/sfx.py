MUSIC = "B"
ARP = [0, 2, 3, 1]
CTA_BEAT = 11
CUTS = [(4, "it", 0, -0.12), (8, "gadget", 0, -0.35)]


def cues(wt, TL):
    c = []
    a = c.append
    # 1 hook: details through the air; can't someone copy them?
    a(("whoosh", wt(1, "tap") - 0.2, -17, 0.3, {"d": 0.45}))
    for i in range(6):
        a(("blip", wt(1, "sends") + i * 0.13, -24, 0.1 * i - 0.3, {"f": 1900 + 120 * i, "d": 0.035}))
    a(("pop", wt(1, "details") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(1, "air") - 0.25, -17, 0, {"d": 0.5}))
    a(("whoosh_rev", wt(1, "so") - 0.3, -18, -0.4, {"d": 0.4}))
    a(("glitch", wt(1, "copy") - 0.12, -20, -0.3, {}))
    a(("pop", wt(1, "them") - 0.1, -13, 0.3, {}))
    # 2 tap for a snack, beep, done
    a(("pop", wt(2, "snack") - 0.1, -15, -0.3, {}))
    a(("ding", wt(2, "beep") - 0.03, -14, 0, {"f": 2093.0, "d": 0.35}))
    a(("chime", wt(2, "done") - 0.05, -15, 0.3, {}))
    # 3 a sneaky gadget recorded that tap; could it pay later?
    a(("pop", wt(3, "sneaky") - 0.15, -14, -0.3, {}))
    a(("buzzer", wt(3, "recorded") - 0.05, -24, -0.3, {}))
    for i in range(8):
        a(("blip", wt(3, "recorded") + 0.1 + i * 0.11, -25, -0.4, {"f": 1500 if i % 2 else 2100, "d": 0.03}))
    a(("whoosh", wt(3, "pay") - 0.3, -17, 0.3, {"d": 0.5}))
    a(("pop", wt(3, "later") - 0.1, -13, 0, {}))
    # 4 the secret key inside the chip, which never leaves it
    a(("sparkle", wt(4, "clever"), -18, 0.3, {"d": 0.9, "count": 9, "seed": 61}))
    a(("whoosh_rev", wt(4, "inside") - 0.35, -17, 0, {"d": 0.45}))
    a(("riser", wt(4, "secret") - 0.45, -21, 0, {"d": 0.5}))
    a(("ding", wt(4, "key") - 0.03, -15, 0, {"f": 1318.5, "d": 0.7}))
    a(("boom", wt(4, "never") - 0.05, -13, 0, {}))
    a(("buzzer", wt(4, "leaves") + 0.2, -22, 0.3, {}))
    for i in range(5):
        a(("blip", wt(4, "tap") - 0.3 + i * 0.12, -24, 0.4, {"f": 2000 + 150 * i, "d": 0.035}))
    # 5 every tap, a brand-new code
    a(("pop", wt(5, "every") - 0.1, -15, 0.3, {}))
    a(("ding", wt(5, "key") - 0.05, -18, -0.3, {"f": 1568.0, "d": 0.5}))
    for k in range(3):
        a(("pop", wt(5, "brand-new") - 0.2 + 0.9 * k - 0.15 * k, -14, -0.3 + 0.3 * k, {}))
        a(("blip", wt(5, "brand-new") - 0.05 + 0.75 * k, -20, 0, {"f": 2200 + 200 * k, "d": 0.05}))
    a(("boom", wt(5, "one") - 0.05, -13, 0, {}))
    # 6 mixed from the amount and a random number
    a(("whoosh", wt(6, "mixed") - 0.25, -17, 0, {"d": 0.5}))
    a(("pop", wt(6, "details") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(6, "details") + 0.5, -20, 0, {"d": 0.4}))
    a(("pop", wt(6, "amount") - 0.1, -15, -0.3, {}))
    a(("whoosh", wt(6, "amount") + 0.45, -20, 0, {"d": 0.4}))
    a(("pop", wt(6, "random") - 0.2, -15, 0.3, {}))
    for i in range(4):
        a(("blip", wt(6, "number") + i * 0.1, -23, 0.3, {"f": 1700 + 300 * i, "d": 0.03}))
    a(("chime", wt(6, "machine") + 0.05, -16, 0, {}))
    # 7 the bank checks; it was the real card
    a(("pop", wt(7, "bank") - 0.2, -15, 0.3, {}))
    a(("whoosh", wt(7, "checks") - 0.3, -18, 0, {"d": 0.5}))
    a(("chime", wt(7, "real") - 0.05, -15, 0, {}))
    a(("sparkle", wt(7, "real"), -18, 0, {"d": 0.9, "count": 9, "seed": 62}))
    # 8 a recorded code is useless; no key, no new codes
    a(("whoosh", wt(8, "recorded") - 0.3, -17, 0.3, {"d": 0.5}))
    a(("buzzer", wt(8, "useless") - 0.05, -16, 0.3, {}))
    a(("boom", wt(8, "once") - 0.05, -12, 0, {}))
    for i in range(6):
        a(("blip", wt(8, "grab") + i * 0.11, -25, -0.4, {"f": 1500 if i % 2 else 2100, "d": 0.03}))
    a(("pop", wt(8, "number") - 0.1, -15, -0.3, {}))
    a(("pop", wt(8, "key") - 0.15, -15, 0.3, {}))
    a(("buzzer", wt(8, "key") + 0.1, -22, 0.3, {}))
    a(("boom", wt(8, "codes") - 0.05, -13, 0, {}))
    # 9 phone wallets send a token instead
    a(("whoosh", wt(9, "further") - 0.3, -17, 0, {"d": 0.5}))
    a(("buzzer", wt(9, "real") + 0.05, -23, 0.3, {}))
    a(("riser", wt(9, "stand-in") - 0.45, -21, 0, {"d": 0.5}))
    a(("pop", wt(9, "stand-in") - 0.05, -14, 0, {}))
    a(("ding", wt(9, "token") - 0.03, -15, -0.2, {"f": 1760.0, "d": 0.6}))
    a(("sparkle", wt(9, "token"), -18, -0.2, {"d": 0.9, "count": 9, "seed": 63}))
    # 10 try it: check the receipt
    a(("pop", wt(10, "pay") - 0.1, -15, 0.3, {}))
    a(("whoosh_rev", wt(10, "check") - 0.3, -17, -0.3, {"d": 0.5}))
    a(("pop", wt(10, "4") - 0.1, -14, 0, {}))
    a(("boom", wt(10, "match") - 0.05, -13, 0, {}))
    a(("ding", wt(10, "card") + 0.05, -17, 0.3, {"f": 1318.5, "d": 0.6}))
    # 12 closer
    a(("pop", wt(12, "asks") - 0.15, -15, 0, {}))
    a(("chime", wt(12, "you") + 0.1, -19, 0, {}))
    return c
