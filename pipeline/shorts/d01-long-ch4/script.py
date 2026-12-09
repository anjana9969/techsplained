# Day 1 long video, sensors 4 and 5: the compass (magnetometer) and the air pressure sensor (barometer).
# Facts: Earth's field is about 25 to 65 microtesla, a fridge magnet about 5 millitesla (~100x). Phone magnetometers
# measure the field in three axes; map apps ask for a figure-8 to calibrate. Air pressure falls with height; phone
# barometers use a thin MEMS membrane; Bosch says its BMP390 can measure height changes below 10 cm.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Sensors four and five: the compass, and the air pressure sensor.",
     "Sensors four and five: the compass, and the air pressure sensor.", ["four", "five:", "compass,", "pressure"]),
    (2, "F", "Open a map, and the little arrow turns when you turn.", "Open a map, and the little arrow turns when you turn.",
     ["map,", "arrow", "turn."]),
    (2, "F", "So how does your phone know which way you're facing?", "So how does your phone know which way you're facing?", ["facing?"]),
    (3, "F", "The whole Earth is a giant magnet. A weak one!", "The whole Earth is a giant magnet. A weak one!", ["Earth", "magnet.", "weak"]),
    (3, "F", "Even a fridge magnet is about a hundred times stronger.", "Even a fridge magnet is about 100 times stronger.",
     ["fridge", "100", "stronger."]),
    (4, "F", "A tiny magnetic sensor, called a magnetometer, feels that faint pull in three directions, and works out which way is north.",
     "A tiny magnetic sensor, called a magnetometer, feels that faint pull in three directions, and works out which way is north.",
     ["magnetometer,", "three", "north."]),
    (5, "F", "That's why your map sometimes asks you to wave your phone in a figure eight. It's tuning its compass!",
     "That's why your map sometimes asks you to wave your phone in a figure 8. It's tuning its compass!", ["figure", "8.", "tuning"]),
    (6, "F", "Now, the air pressure sensor. Air has weight.", "Now, the air pressure sensor. Air has weight.", ["air", "weight."]),
    (6, "F", "The higher you go, the less air there is, pressing down on you.", "The higher you go, the less air there is, pressing down on you.",
     ["higher", "less"]),
    (7, "F", "Inside the chip is a tiny, super thin membrane, like the skin of a drum. It bends as the pressure changes.",
     "Inside the chip is a tiny, super-thin membrane, like the skin of a drum. It bends as the pressure changes.",
     ["membrane,", "drum.", "bends"]),
    (8, "F", "The best ones can notice you rise by less than ten centimetres!", "The best ones can notice you rise by less than 10 centimetres!",
     ["10", "centimetres!"]),
    (8, "F", "So your phone knows when you climb the stairs, and which floor you're on.",
     "So your phone knows when you climb the stairs, and which floor you're on.", ["stairs,", "floor"]),
]
KEYCOL = {"four": "c", "five:": "c", "compass,": "g", "pressure": "p", "map,": "y", "arrow": "c", "turn.": "y", "facing?": "y",
          "Earth": "c", "magnet.": "p", "weak": "o", "fridge": "y", "100": "o", "stronger.": "p", "magnetometer,": "g", "three": "c",
          "north.": "y", "figure": "y", "8.": "y", "tuning": "g", "air": "c", "weight.": "y", "higher": "c", "less": "p",
          "membrane,": "c", "drum.": "y", "bends": "p", "10": "y", "centimetres!": "g", "stairs,": "c", "floor": "y"}
SPOKEN_SYLLABLES = {"100": 3, "8.": 1, "10": 1, "you're": 1, "That's": 1, "It's": 1}
