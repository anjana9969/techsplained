# Day 3 long video, chapter 2: why water heats up (and dry things barely do).
# Facts (checked 12 Dec 2026): microwaves make water molecules vibrate, producing heat (FDA); water molecules are vibrated
# back and forth and the friction heats the food; rate depends on moisture content (ARPANSA); polar molecules, especially
# water, rotate (IEEE Spectrum); torques on the molecular dipoles (HyperPhysics). Glass, paper, ceramic or plastic let
# microwaves pass through; containers can get hot from the hot food (FDA).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter two: why water heats up.", "Chapter two: why water heats up.", ["two:", "water"]),
    (2, "F", "Microwaves are a cousin of light: invisible waves of electric and magnetic energy.",
     "Microwaves are a cousin of light: invisible waves of electric and magnetic energy.", ["cousin", "light:", "invisible"]),
    (3, "F", "As a wave rushes past, its electric push flips back and forth, billions of times a second.",
     "As a wave rushes past, its electric push flips back and forth, billions of times a second.", ["push", "flips", "billions"]),
    (4, "F", "Now, meet a water molecule. One end is slightly positive, and the other end is slightly negative.",
     "Now, meet a water molecule. One end is slightly positive, and the other end is slightly negative.", ["water", "positive,", "negative."]),
    (5, "F", "So every time the push flips, the molecule gets tugged, and twists to follow it.",
     "So every time the push flips, the molecule gets tugged, and twists to follow it.", ["flips,", "tugged,", "twists"]),
    (6, "F", "Billions of molecules, twisting and bumping into their neighbours. And all that jostling is heat!",
     "Billions of molecules, twisting and bumping into their neighbours. And all that jostling is heat!", ["Billions", "bumping", "jostling", "heat!"]),
    (7, "F", "Your food is full of water, so it heats up fast.", "Your food is full of water, so it heats up fast.", ["water,", "fast."]),
    (8, "F", "But glass, paper and most plastics let the waves pass straight through, so they hardly heat up at all.",
     "But glass, paper and most plastics let the waves pass straight through, so they hardly heat up at all.", ["glass,", "paper", "plastics", "through,"]),
    (9, "F", "If your plate gets hot, it's mostly the hot food warming it up.", "If your plate gets hot, it's mostly the hot food warming it up.",
     ["plate", "food"]),
]
KEYCOL = {"two:": "c", "water": "c", "cousin": "y", "light:": "y", "invisible": "c", "push": "o", "flips": "y", "billions": "g",
          "positive,": "r", "negative.": "c", "flips,": "y", "tugged,": "o", "twists": "c", "Billions": "y", "bumping": "p",
          "jostling": "o", "heat!": "r", "water,": "c", "fast.": "o", "glass,": "c", "paper": "y", "plastics": "p", "through,": "g",
          "plate": "c", "food": "o"}
SPOKEN_SYLLABLES = {"it's": 1, "Microwaves": 3}
