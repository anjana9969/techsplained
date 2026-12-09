# Day 1 long video, sensor 6: GPS.
# Facts (gps.gov, NOAA, NIST, ESA): about 31 GPS satellites ~20,200 km up, each with atomic clocks, broadcasting time
# and position; a receiver needs at least four; signals take ~0.07-0.09 s; receivers only listen. Relativity makes
# the satellite clocks run ~38 microseconds a day fast (+45 gravity, -7 speed); uncorrected, ~10 km a day of error.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Sensor number six: the GPS.", "Sensor number six: the GPS.", ["six:", "GPS."]),
    (2, "F", "Open a map, and a little blue dot shows exactly where you are. Even in the middle of nowhere.",
     "Open a map, and a little blue dot shows exactly where you are. Even in the middle of nowhere.", ["blue", "dot", "nowhere."]),
    (3, "F", "About twenty thousand kilometres above you, around thirty GPS satellites circle the Earth.",
     "About 20,000 kilometres above you, around 30 GPS satellites circle the Earth.", ["20,000", "30", "satellites"]),
    (4, "F", "Each one carries super precise atomic clocks, and keeps sending out the time, and where it is.",
     "Each one carries super-precise atomic clocks, and keeps sending out the time, and where it is.", ["atomic", "clocks,", "time,"]),
    (5, "F", "Your phone listens. The signals take less than a tenth of a second to arrive.",
     "Your phone listens. The signals take less than a tenth of a second to arrive.", ["listens.", "tenth"]),
    (5, "F", "The later a signal arrives, the farther away that satellite must be.",
     "The later a signal arrives, the farther away that satellite must be.", ["later", "farther"]),
    (6, "F", "Know your distance to at least four satellites, and there's only one spot you can be. Your blue dot!",
     "Know your distance to at least 4 satellites, and there's only one spot you can be. Your blue dot!", ["4", "one", "dot!"]),
    (7, "F", "Here's the twist: your phone never talks back. The satellites have no idea where you are!",
     "Here's the twist: your phone never talks back. The satellites have no idea where you are!", ["twist:", "never", "idea"]),
    (8, "F", "And because of Einstein's relativity, those clocks in space run fast, by about thirty eight millionths of a second every day.",
     "And because of Einstein's relativity, those clocks in space run fast, by about 38 millionths of a second every day.",
     ["relativity,", "fast,", "38"]),
    (8, "F", "If engineers didn't correct for that, your blue dot would drift about ten kilometres a day!",
     "If engineers didn't correct for that, your blue dot would drift about 10 kilometres a day!", ["correct", "drift", "10"]),
]
KEYCOL = {"six:": "c", "GPS.": "y", "blue": "c", "dot": "c", "nowhere.": "o", "20,000": "y", "30": "g", "satellites": "c",
          "atomic": "p", "clocks,": "y", "time,": "c", "listens.": "g", "tenth": "y", "later": "o", "farther": "p", "4": "y",
          "one": "g", "dot!": "c", "twist:": "p", "never": "o", "idea": "y", "relativity,": "p", "fast,": "o", "38": "y",
          "correct": "g", "drift": "o", "10": "y"}
SPOKEN_SYLLABLES = {"GPS.": 3, "GPS": 3, "20,000": 4, "30": 2, "4": 1, "38": 3, "10": 1, "Here's": 1, "there's": 1, "didn't": 2}
