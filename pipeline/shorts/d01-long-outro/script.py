# Day 1 long video outro: recap of the seven sensors, subscribe line, question for the comments.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Motion, proximity, light, compass, air pressure, GPS, and your face.",
     "Motion, proximity, light, compass, air pressure, GPS, and your face.", ["Motion,", "proximity,", "light,", "compass,", "pressure,", "GPS,", "face."]),
    (1, "F", "That's seven hidden senses, in the phone in your pocket!", "That's 7 hidden senses, in the phone in your pocket!", ["7", "senses,", "pocket!"]),
    (2, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (3, "F", "Which sensor surprised you the most? Tell me in the comments!", "Which sensor surprised you the most? Tell me in the comments!",
     ["surprised", "comments!"]),
]
KEYCOL = {"Motion,": "c", "proximity,": "p", "light,": "y", "compass,": "g", "pressure,": "p", "GPS,": "o", "face.": "p", "7": "y",
          "senses,": "c", "pocket!": "g", "Like": "c", "subscribe": "r", "surprised": "y", "comments!": "c"}
SPOKEN_SYLLABLES = {"GPS,": 3, "7": 2, "That's": 1}
