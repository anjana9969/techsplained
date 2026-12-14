# Day 7 long video, chapter 3: why four satellites, not three.
# Facts (checked 14 Dec 2026): a receiver needs its distance from at least four satellites to find its position (GPS.gov poster;
# NOAA); the receiver clocks are not atomic standards (quartz oscillators), so the receiver must solve for its own clock error:
# four unknowns, the three position coordinates and the receiver clock error; three pseudoranges solve the position and the fourth
# the clock offset (Penn State GEOG 862, "The Receiver Clock Bias" and "The Navigation Solution"); the same clock error is in every
# measurement; GPS accuracy depends on the number of visible satellites (Apple, "About privacy and Location Services").
# Trilateration geometry (sphere, circle, two points; one of them usually far from Earth's surface) is standard geometry.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter three: why four satellites, not three?", "Chapter three: why 4 satellites, not 3?", ["three:", "4", "3?"]),
    (2, "F", "Knowing your distance from one satellite puts you somewhere on a giant ball around it.",
     "Knowing your distance from one satellite puts you somewhere on a giant ball around it.", ["one", "somewhere", "ball"]),
    (3, "F", "Add a second satellite, and you must be where the two balls meet: a big circle.",
     "Add a second satellite, and you must be where the two balls meet: a big circle.", ["second", "meet:", "circle."]),
    (3, "F", "A third one cuts that circle down to just two points, and one of them is usually far out in space.",
     "A third one cuts that circle down to just 2 points, and one of them is usually far out in space.", ["third", "2", "space."]),
    (4, "F", "So why four? Because your phone doesn't have an atomic clock. Its little quartz clock is far less precise.",
     "So why 4? Because your phone doesn't have an atomic clock. Its little quartz clock is far less precise.", ["4?", "doesn't", "quartz"]),
    (5, "F", "That tiny clock error makes every distance a little bit wrong, all by the same amount.",
     "That tiny clock error makes every distance a little bit wrong, all by the same amount.", ["error", "wrong,", "same"]),
    (6, "F", "A fourth satellite lets your phone solve for its clock error too.", "A fourth satellite lets your phone solve for its clock error too.",
     ["fourth", "clock", "too."]),
    (6, "F", "Four measurements, four unknowns: east-west, north-south, up-down, and time!",
     "4 measurements, 4 unknowns: east-west, north-south, up-down, and time!", ["measurements,", "unknowns:", "time!"]),
    (7, "F", "And your phone usually hears many more than four, which makes its answer even better.",
     "And your phone usually hears many more than 4, which makes its answer even better.", ["many", "better."]),
]
KEYCOL = {"three:": "c", "4": "y", "3?": "o", "one": "c", "somewhere": "y", "ball": "c", "second": "p", "meet:": "y", "circle.": "p",
          "third": "g", "2": "y", "space.": "o", "4?": "y", "doesn't": "r", "quartz": "c", "error": "r", "wrong,": "r", "same": "y",
          "fourth": "g", "clock": "c", "too.": "g", "measurements,": "c", "unknowns:": "y", "time!": "g", "many": "c", "better.": "g"}
SPOKEN_SYLLABLES = {"4": 1, "4?": 1, "3?": 1, "2": 1, "4,": 1, "doesn't": 2, "east-west,": 2, "north-south,": 2, "up-down,": 2}
