# Day 7 long video, chapter 4: Einstein's correction.
# Facts (checked 14 Dec 2026): GPS satellites move at about 14,000 km/h (Ohio State, R. Pogge; Penn State: 3.874 km/s); special
# relativity: the on-board clocks fall behind ground clocks by about 7 microseconds per day; general relativity: weaker gravity
# far from Earth makes them get ahead by about 45 microseconds per day; net, they tick faster by about 38 microseconds per day;
# uncorrected, position errors would accumulate at about 10 km each day (Ohio State; Physics Today, N. Ashby 2002: more than 11 km
# in one day; Penn State GEOG 862 "The Satellite Clock"); the clocks are set before launch to 10.22999999543 MHz so that they run at
# 10.23 MHz in orbit, the "factory offset" (Penn State; Physics Today); 38 microseconds x 299,792 km/s = 11.4 km (arithmetic; Physics Today:
# "more than 11 km"). Whether the position itself would drift is debated (GPS World, P. Misra: a common clock error is absorbed like the
# receiver clock), so the script states the error as a distance only. The satellite clocks are monitored and regularly corrected from
# the ground (NIST "Knowing where we are"; NASA JPL "What is an atomic clock?").
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter four: Einstein's correction.", "Chapter four: Einstein's correction.", ["four:", "Einstein's", "correction."]),
    (2, "F", "GPS satellites race along at about fourteen thousand kilometres an hour.", "GPS satellites race along at about 14,000 kilometres an hour.",
     ["race", "14,000"]),
    (3, "F", "Einstein showed that moving clocks tick slower. Up there, that's about seven millionths of a second lost every day.",
     "Einstein showed that moving clocks tick slower. Up there, that's about 7 millionths of a second lost every day.", ["moving", "slower.", "7"]),
    (4, "F", "But he also showed that clocks tick faster where gravity is weaker, far from the Earth.",
     "But he also showed that clocks tick faster where gravity is weaker, far from the Earth.", ["faster", "gravity", "weaker,"]),
    (4, "F", "That adds about forty five millionths of a second every day.", "That adds about 45 millionths of a second every day.", ["adds", "45"]),
    (5, "F", "Put together, the satellite clocks run about thirty eight millionths of a second fast, every single day.",
     "Put together, the satellite clocks run about 38 millionths of a second fast, every single day.", ["together,", "38", "fast,"]),
    (6, "F", "That sounds tiny, but radio signals travel more than ten kilometres in that time!",
     "That sounds tiny, but radio signals travel more than 10 kilometres in that time!", ["tiny,", "10"]),
    (6, "F", "And left alone, the error would keep growing, every day.", "And left alone, the error would keep growing, every day.", ["alone,", "growing,"]),
    (7, "F", "So engineers set the satellite clocks to tick a tiny bit slower before launch.",
     "So engineers set the satellite clocks to tick a tiny bit slower before launch.", ["engineers", "slower", "launch."]),
    (7, "F", "Once in orbit, they stay in step with clocks on the ground, with a little help from ground control.",
     "Once in orbit, they stay in step with clocks on the ground, with a little help from ground control.", ["step", "control."]),
]
KEYCOL = {"four:": "c", "Einstein's": "o", "correction.": "y", "race": "c", "14,000": "y", "moving": "c", "slower.": "c", "7": "c",
          "faster": "o", "gravity": "p", "weaker,": "p", "adds": "o", "45": "o", "together,": "y", "38": "y", "fast,": "o",
          "tiny,": "c", "10": "r", "alone,": "o", "growing,": "r", "engineers": "g", "slower": "c", "launch.": "y", "step": "g", "control.": "c"}
SPOKEN_SYLLABLES = {"GPS": 3, "14,000": 4, "7": 2, "45": 3, "38": 3, "10": 1, "that's": 1, "Einstein's": 3, "kilometres": 4}
