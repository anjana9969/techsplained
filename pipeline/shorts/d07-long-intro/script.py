# Day 7 long video (5:30 PM): How GPS finds you anywhere on Earth. Part: intro.
# Facts (checked 14 Dec 2026): GPS receivers are often accurate to within a few yards (NOAA "What is GPS?"); GPS satellites fly
# at about 20,200 km (GPS.gov space segment); the receiver only listens: one-way radio-navigation signals (NASA "What is GPS?").
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Your phone knows where you are, to within a few metres, even in the middle of nowhere.",
     "Your phone knows where you are, to within a few metres, even in the middle of nowhere.", ["knows", "few", "nowhere."]),
    (2, "F", "No map signs. No one to ask. So who's telling it?", "No map signs. No one to ask. So who's telling it?", ["signs.", "ask.", "telling"]),
    (3, "F", "The answer is circling twenty thousand kilometres above your head.",
     "The answer is circling 20,000 kilometres above your head.", ["circling", "20,000", "head."]),
    (4, "F", "Today, we'll find out: the satellites and their super-precise clocks, how time turns into distance, why you need four satellites, not three, how Einstein keeps your map right, and why your phone also listens to Wi-Fi.",
     "Today, we'll find out: the satellites and their super-precise clocks, how time turns into distance, why you need 4 satellites, not 3, how Einstein keeps your map right, and why your phone also listens to Wi-Fi.",
     ["clocks,", "distance,", "4", "Einstein", "Wi-Fi."]),
    (5, "F", "Let's go up and meet the satellites.", "Let's go up and meet the satellites.", ["up", "satellites."]),
]
KEYCOL = {"knows": "c", "few": "y", "nowhere.": "o", "signs.": "r", "ask.": "r", "telling": "y", "circling": "c", "20,000": "y",
          "head.": "g", "clocks,": "p", "distance,": "c", "4": "y", "Einstein": "o", "Wi-Fi.": "g", "up": "y", "satellites.": "c"}
SPOKEN_SYLLABLES = {"20,000": 4, "who's": 1, "we'll": 1, "Let's": 1, "4": 1, "3,": 1, "super-precise": 4, "Wi-Fi.": 2, "metres,": 2}
