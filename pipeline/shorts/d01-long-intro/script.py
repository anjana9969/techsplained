# Day 1 long video (5:30 PM): Every hidden sensor inside your phone, explained. Part: intro + card for sensor 1.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Your phone can feel, see, hear, and even sense which way is north.",
     "Your phone can feel, see, hear, and even sense which way is north.", ["feel,", "see,", "hear,", "north."]),
    (2, "F", "So how many senses does it really have?", "So how many senses does it really have?", ["senses"]),
    (3, "F", "Hidden inside is a whole team of tiny sensors, most of them smaller than a grain of rice.",
     "Hidden inside is a whole team of tiny sensors, most of them smaller than a grain of rice.", ["team", "sensors,", "rice."]),
    (4, "F", "Let's open one up, and meet them, one by one.", "Let's open one up, and meet them, one by one.", ["open", "meet"]),
    (5, "F", "Sensor number one: the motion sensor.", "Sensor number one: the motion sensor.", ["one:", "motion"]),
]
KEYCOL = {"feel,": "c", "see,": "y", "hear,": "p", "north.": "g", "senses": "y", "team": "c", "sensors,": "y",
          "rice.": "g", "open": "p", "meet": "y", "one:": "c", "motion": "y"}
SPOKEN_SYLLABLES = {"Let's": 1}
