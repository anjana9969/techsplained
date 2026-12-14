# Day 7 long video, chapter 5: why your phone also uses Wi-Fi and phone towers.
# Facts (checked 14 Dec 2026): walls, vehicle roofs, tall buildings, mountains and other obstructions can block line of sight to
# GPS satellites; when this happens the device uses Wi-Fi or cellular networks to determine its position until the satellites
# are visible again; Location Services uses cellular, Wi-Fi, GPS and Bluetooth; devices add the geotagged locations of nearby Wi-Fi
# hotspots and cell towers to Apple's crowd-sourced database (Apple, "About privacy and Location Services", May 2026); assisted
# GNSS gives the receiver the data it needs over a radio network instead of the slow satellite link; the satellite data rate is
# only 50 bit/s, and a regular GPS unit may need as long as 12.5 minutes to download the almanac and ephemerides (Wikipedia,
# "Assisted GNSS").
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter five: Wi-Fi and phone towers.", "Chapter five: Wi-Fi and phone towers.", ["five:", "Wi-Fi", "towers."]),
    (2, "F", "Satellite signals need a clear view of the sky. Walls, roofs and tall buildings can block them.",
     "Satellite signals need a clear view of the sky. Walls, roofs and tall buildings can block them.", ["clear", "sky.", "block"]),
    (3, "F", "So when the sky is hidden, your phone looks for other clues: the Wi-Fi networks and phone towers around it.",
     "So when the sky is hidden, your phone looks for other clues: the Wi-Fi networks and phone towers around it.", ["hidden,", "clues:", "Wi-Fi", "towers"]),
    (4, "F", "Phone makers keep a huge map of where Wi-Fi hotspots and towers are, helped by phones like yours.",
     "Phone makers keep a huge map of where Wi-Fi hotspots and towers are, helped by phones like yours.", ["huge", "map", "yours."]),
    (5, "F", "Spot a few networks it knows, and your phone can work out roughly where you are, even indoors.",
     "Spot a few networks it knows, and your phone can work out roughly where you are, even indoors.", ["knows,", "roughly", "indoors."]),
    (6, "F", "The internet helps GPS too. Satellites send their data really slowly: just fifty bits a second.",
     "The internet helps GPS too. Satellites send their data really slowly: just 50 bits a second.", ["internet", "slowly:", "50"]),
    (6, "F", "A plain GPS can take up to twelve and a half minutes to download it all!", "A plain GPS can take up to 12.5 minutes to download it all!",
     ["plain", "12.5"]),
    (7, "F", "Your phone grabs that data over the internet instead, so it finds you much faster.",
     "Your phone grabs that data over the internet instead, so it finds you much faster.", ["grabs", "internet", "faster."]),
]
KEYCOL = {"five:": "c", "Wi-Fi": "y", "towers.": "o", "clear": "c", "sky.": "c", "block": "r", "hidden,": "p", "clues:": "y",
          "towers": "o", "huge": "y", "map": "g", "yours.": "c", "knows,": "c", "roughly": "y", "indoors.": "g", "internet": "c",
          "slowly:": "r", "50": "r", "plain": "o", "12.5": "r", "grabs": "g", "faster.": "g"}
SPOKEN_SYLLABLES = {"Wi-Fi": 2, "GPS": 3, "50": 2, "12.5": 6, "roofs": 1}
