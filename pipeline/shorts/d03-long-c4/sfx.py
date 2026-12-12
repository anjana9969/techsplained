MUSIC = "C"
ARP = [0, 1, 2, 3]
CTA_BEAT = None
CUTS = []


def cues(wt, TL):
    return [("boom", wt(1, "chapter") - 0.03, -11, 0, {}), ("whoosh", 0.0, -16, 0.3, {"d": 0.5}), ("pop", wt(1, "door") - 0.05, -14, 0, {})]
