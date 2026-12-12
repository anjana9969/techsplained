# Day 3 long video, chapter 5: microwave myths.
# Facts (checked 12 Dec 2026): microwaves do not make food radioactive; they are only produced while the oven runs (EPA);
# they cease to exist once the power is off (ARPANSA); ovens do not cook from the inside out: outer layers are heated by
# the microwaves, the inside mainly by conduction (FDA); penetration depth in water about 1.4 cm (HyperPhysics, after
# Chaplin); foil touching the sides may spark; follow the maker's directions (ARPANSA); metal can damage the oven (FDA);
# oven walls are not heated by microwaves (ARPANSA); leakage limited by standard, and at 20 inches it is about 1/100 of the
# value at 2 inches (FDA); superheated water in a clean cup can erupt (FDA, ARPANSA).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter five: microwave myths.", "Chapter five: microwave myths.", ["five:", "myths."]),
    (2, "F", "Myth number one: microwaves make your food radioactive.", "Myth number one: microwaves make your food radioactive.", ["one:", "radioactive."]),
    (3, "F", "False! The waves turn into heat in the food, and the moment the oven switches off, they're gone.",
     "False! The waves turn into heat in the food, and the moment the oven switches off, they're gone.", ["False!", "heat", "off,", "gone."]),
    (4, "F", "Myth number two: microwaves cook food from the inside out.", "Myth number two: microwaves cook food from the inside out.", ["two:", "inside", "out."]),
    (5, "F", "Also false! The waves only reach a centimeter or two into the food.", "Also false! The waves only reach a centimetre or two into the food.",
     ["false!", "centimetre", "two"]),
    (5, "F", "They heat the outer layers, and the heat spreads inward from there.", "They heat the outer layers, and the heat spreads inward from there.",
     ["outer", "inward"]),
    (6, "F", "That's why thick food needs a little time to stand, so the heat can reach the middle.",
     "That's why thick food needs a little time to stand, so the heat can reach the middle.", ["thick", "stand,", "middle."]),
    (7, "F", "Myth number three: metal always makes sparks.", "Myth number three: metal always makes sparks.", ["three:", "metal", "sparks."]),
    (8, "F", "Not exactly. The oven's own walls are metal!", "Not exactly. The oven's own walls are metal!", ["exactly.", "walls", "metal!"]),
    (9, "F", "But foil can spark, and metal can damage the oven. So keep metal out, unless your microwave's instructions say it's okay.",
     "But foil can spark, and metal can damage the oven. So keep metal out, unless your microwave's instructions say it's okay.",
     ["foil", "spark,", "damage", "instructions"]),
    (10, "F", "And standing close? Ovens are built to strict safety limits, and the waves fade fast. Half a meter away, they're about a hundred times weaker.",
     "And standing close? Ovens are built to strict safety limits, and the waves fade fast. Half a metre away, they're about 100 times weaker.",
     ["close?", "safety", "fade", "100", "weaker."]),
    (11, "F", "Just never use one with a damaged door.", "Just never use one with a damaged door.", ["never", "damaged", "door."]),
    (12, "F", "One real thing to watch: plain water, heated alone in a clean cup, can get hotter than boiling without bubbling, then suddenly burst up.",
     "One real thing to watch: plain water, heated alone in a clean cup, can get hotter than boiling without bubbling, then suddenly burst up.",
     ["real", "water,", "hotter", "bubbling,", "burst"]),
    (13, "F", "So always take hot drinks out carefully.", "So always take hot drinks out carefully.", ["hot", "carefully."]),
]
KEYCOL = {"five:": "c", "myths.": "y", "one:": "c", "radioactive.": "g", "False!": "r", "heat": "o", "off,": "c", "gone.": "y",
          "two:": "c", "inside": "y", "out.": "y", "false!": "r", "centimetre": "o", "two": "o", "outer": "o", "inward": "c",
          "thick": "y", "stand,": "c", "middle.": "o", "three:": "c", "metal": "y", "sparks.": "o", "exactly.": "p", "walls": "c",
          "metal!": "y", "foil": "c", "spark,": "y", "damage": "r", "instructions": "g", "close?": "y", "safety": "g", "fade": "c",
          "100": "y", "weaker.": "g", "never": "r", "damaged": "o", "door.": "y", "real": "y", "water,": "c", "hotter": "o",
          "bubbling,": "c", "burst": "r", "hot": "o", "carefully.": "g"}
SPOKEN_SYLLABLES = {"100": 3, "That's": 1, "oven's": 2, "microwave's": 3, "it's": 1, "they're": 1, "centimetre": 4, "radioactive.": 6}
