# Day 7 long video, chapter 1: the satellites and their atomic clocks.
# Facts (checked 14 Dec 2026): GPS satellites fly in medium Earth orbit at about 20,200 km and each circles the Earth twice a
# day; they are arranged in six equally spaced orbital planes, and the 24-slot arrangement ensures users can view at least four
# satellites from virtually any point on the planet; 31 operational satellites as of 2023 (GPS.gov space segment); each carries
# redundant atomic clocks and transmits its position and time at regular intervals (NASA "What is GPS?"; GPS.gov poster: the
# satellites broadcast their locations, status and precise time from on-board atomic clocks); the on-board atomic clock ticks
# with a nominal accuracy of about 1 nanosecond, and satellite clocks usually agree with the ground ensemble to within about 20 ns (Physics Today) (Ohio State, R. Pogge, "Real-World Relativity: the GPS navigation system");
# the Standard Positioning Service is available to all users worldwide, free of any direct user charges (NASA "What is GPS?").
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter one: the satellites and their clocks.", "Chapter one: the satellites and their clocks.", ["one:", "satellites", "clocks."]),
    (2, "F", "About thirty GPS satellites circle the Earth, around twenty thousand kilometres up.",
     "About 30 GPS satellites circle the Earth, around 20,000 kilometres up.", ["30", "GPS", "20,000"]),
    (2, "F", "Each one zooms all the way around the planet twice a day.", "Each one zooms all the way around the planet twice a day.",
     ["zooms", "twice"]),
    (3, "F", "They fly on six different paths, spread out so that almost anywhere on Earth, at least four are above you.",
     "They fly on 6 different paths, spread out so that almost anywhere on Earth, at least 4 are above you.", ["6", "anywhere", "4"]),
    (4, "F", "Inside each satellite are atomic clocks, so precise they count time in billionths of a second.",
     "Inside each satellite are atomic clocks, so precise they count time in billionths of a second.", ["atomic", "clocks,", "billionths"]),
    (5, "F", "And every satellite keeps calling out two things: the exact time, and exactly where it is.",
     "And every satellite keeps calling out two things: the exact time, and exactly where it is.", ["calling", "time,", "where"]),
    (6, "F", "Like a lighthouse that never stops flashing, for anyone who's listening.",
     "Like a lighthouse that never stops flashing, for anyone who's listening.", ["lighthouse", "anyone", "listening."]),
    (6, "F", "And anyone in the world can use those signals, for free!", "And anyone in the world can use those signals, for free!",
     ["world", "free!"]),
]
KEYCOL = {"one:": "c", "satellites": "y", "clocks.": "p", "30": "y", "GPS": "c", "20,000": "y", "zooms": "o", "twice": "g",
          "6": "y", "anywhere": "c", "4": "g", "atomic": "p", "clocks,": "p", "billionths": "y", "calling": "c", "time,": "y",
          "where": "g", "lighthouse": "y", "anyone": "c", "listening.": "g", "world": "c", "free!": "g"}
SPOKEN_SYLLABLES = {"30": 2, "GPS": 3, "20,000": 4, "6": 1, "4": 1, "they're": 1, "who's": 1, "billionths": 2, "kilometres": 4}
