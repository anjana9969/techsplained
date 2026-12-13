# Day 4, Short 2 (7:30 PM): Why does your microwave have a spinning plate?
# Facts (checked 13 Dec 2026): the waves are reflected between the oven's inner walls and form a fixed pattern of standing
# waves; at the nodes there is almost no heating, at the antinodes heating is strong; the turntable keeps changing the food's
# position so the waves it meets even out; ovens without one use special metal blades ("mode stirrers") that rotate to keep
# changing how the waves reflect, usually hidden under the floor plate or behind a plastic cover (36Kr explainer, Nov 2026;
# Wikipedia "Microwave oven": radiating microwaves into a chamber gives very uneven heating; a stirrer is a fan-like mechanism of
# microwave-reflective blades). The peaks and troughs stay in the same place; stop the plate turning and chocolate melts in
# spots 6 cm apart; with the plate turning the melt points spread across the bar so it warms evenly; chocolate can get very
# hot very quickly (OpenLearn, The Open University; Univ. of Arizona Optical Sciences outreach: remove the turntable, spots
# about 6 cm apart).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "The spinning plate in your microwave is secretly fighting hot spots.",
     "The spinning plate in your microwave is secretly fighting hot spots.", ["spinning", "fighting", "hot"]),
    (1, "F", "What hot spots?", "What hot spots?", ["What", "spots?"]),
    (2, "F", "Ever heated leftovers, and one bite was burning hot, but the next was still cold?",
     "Ever heated leftovers, and one bite was burning hot, but the next was still cold?", ["burning", "cold?"]),
    (3, "F", "So why can't a microwave heat everything the same?", "So why can't a microwave heat everything the same?", ["can't", "same?"]),
    (4, "F", "Inside the metal box, the microwaves bounce off the walls, back and forth, crossing over each other.",
     "Inside the metal box, the microwaves bounce off the walls, back and forth, crossing over each other.", ["metal", "bounce", "crossing"]),
    (5, "F", "Where the waves add up, you get hot spots.", "Where the waves add up, you get hot spots.", ["add", "hot"]),
    (5, "F", "Where they cancel out, almost nothing heats up.", "Where they cancel out, almost nothing heats up.", ["cancel", "nothing"]),
    (6, "F", "And here's the catch: those spots don't move.", "And here's the catch: those spots don't move.", ["catch:", "don't", "move."]),
    (7, "F", "So if the hot spots can't move, your food has to!", "So if the hot spots can't move, your food has to!", ["food", "has"]),
    (8, "F", "The plate carries every part of your food through the hot spots, and out again, so it all heats more evenly.",
     "The plate carries every part of your food through the hot spots, and out again, so it all heats more evenly.", ["every", "out", "evenly."]),
    (9, "F", "Microwaves without a spinning plate often hide spinning metal blades instead, that keep moving the hot spots around.",
     "Microwaves without a spinning plate often hide spinning metal blades instead, that keep moving the hot spots around.",
     ["without", "blades", "moving"]),
    (10, "F", "Want to see the hot spots? With a grown-up, stop the plate, and warm a bar of chocolate.",
     "Want to see the hot spots? With a grown-up, stop the plate, and warm a bar of chocolate.", ["see", "grown-up,", "stop", "chocolate."]),
    (10, "F", "It melts in spots, about six centimeters apart!", "It melts in spots, about 6 centimetres apart!", ["melts", "6"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time your food goes round and round, remember...", "So next time your food goes round and round, remember...",
     ["round", "remember..."]),
]
KEYCOL = {"spinning": "y", "fighting": "r", "hot": "o", "What": "c", "spots?": "o", "burning": "o", "cold?": "c", "can't": "r",
          "same?": "y", "metal": "c", "bounce": "y", "crossing": "p", "add": "y", "cancel": "c", "nothing": "c", "catch:": "p",
          "don't": "r", "move.": "y", "food": "y", "has": "g", "every": "g", "out": "o", "evenly.": "g", "without": "r",
          "blades": "c", "moving": "y", "see": "y", "grown-up,": "g", "stop": "r", "chocolate.": "o", "melts": "o", "6": "y",
          "Like": "c", "subscribe": "r", "round": "y", "remember...": "c"}
SPOKEN_SYLLABLES = {"6": 1, "here's": 1, "can't": 1, "don't": 1, "grown-up,": 2, "centimetres": 4, "Microwaves": 3, "microwaves": 3,
                    "microwave": 3, "microwave?": 3}
