# Day 2, Short 2 (7:30 PM): How does your phone know which way is up? (accelerometer)
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Turn your phone sideways, and the video turns too.", "Turn your phone sideways, and the video turns too.", ["sideways,", "turns"]),
    (1, "F", "But how does it know?", "But how does it know?", ["know?"]),
    (2, "F", "There's no eye inside, looking at the floor.", "There's no eye inside, looking at the floor.", ["no", "floor."]),
    (2, "F", "Yet your phone always knows which way is down.", "Yet your phone always knows which way is down.", ["always", "down."]),
    (3, "F", "So what's in there that feels the turn?", "So what's in there that feels the turn?", ["feels", "turn?"]),
    (4, "F", "A tiny chip called an accelerometer.", "A tiny chip called an accelerometer.", ["chip", "accelerometer."]),
    (4, "F", "Carved inside is a little weight, hanging on springs thinner than a human hair.",
     "Carved inside is a little weight, hanging on springs thinner than a human hair.", ["weight,", "springs", "hair."]),
    (5, "F", "But a weight is just a weight. How does the phone know where it moved?",
     "But a weight is just a weight. How does the phone know where it moved?", ["just", "moved?"]),
    (6, "F", "The weight sits between rows of tiny fingers, like two combs.",
     "The weight sits between rows of tiny fingers, like two combs.", ["fingers,", "combs."]),
    (6, "F", "When it shifts, the gaps between the fingers change, and the chip measures that with electricity.",
     "When it shifts, the gaps between the fingers change, and the chip measures that with electricity.", ["shifts,", "gaps", "electricity."]),
    (7, "F", "Gravity always pulls the weight down.", "Gravity always pulls the weight down.", ["Gravity", "down."]),
    (7, "F", "The chip feels that pull in three directions, and turns your screen to match.",
     "The chip feels that pull in three directions, and turns your screen to match.", ["three", "match."]),
    (8, "F", "Tilt the phone, the weight slides, and the screen flips!", "Tilt the phone, the weight slides, and the screen flips!", ["Tilt", "slides,", "flips!"]),
    (9, "F", "And it counts your steps too!", "And it counts your steps too!", ["steps"]),
    (9, "F", "Every step gives the weight a little bounce.", "Every step gives the weight a little bounce.", ["bounce."]),
    (10, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (11, "F", "So remember, every time your screen flips,", "So remember, every time your screen flips...", ["remember,", "flips..."]),
]
KEYCOL = {"sideways,": "c", "turns": "y", "know?": "y", "no": "p", "floor.": "o", "always": "c", "down.": "y",
          "feels": "c", "turn?": "y", "chip": "c", "accelerometer.": "g", "weight,": "y", "springs": "c", "hair.": "o",
          "just": "o", "moved?": "y", "fingers,": "c", "combs.": "y", "shifts,": "o", "gaps": "c", "electricity.": "y",
          "Gravity": "p", "three": "y", "match.": "g", "Tilt": "c", "slides,": "y", "flips!": "g", "steps": "g",
          "bounce.": "y", "Like": "c", "subscribe": "r", "remember,": "y", "flips...": "c"}
SPOKEN_SYLLABLES = {"accelerometer.": 6, "accelerometer": 6}
