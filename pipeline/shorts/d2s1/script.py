# Day 2, Short 1 (7:00 AM): How can your phone recognise your face in the dark? (Face ID)
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "This phone just sprayed thirty thousand dots on your face.", "This phone just sprayed 30,000 dots on your face.", ["sprayed", "30,000"]),
    (1, "F", "And you didn't see a single one.", "And you didn't see a single one.", ["single"]),
    (2, "F", "Lights off. You pick up an iPhone, and it unlocks instantly.", "Lights off. You pick up an iPhone, and it unlocks instantly.", ["off.", "instantly."]),
    (2, "F", "Even in total darkness.", "Even in total darkness.", ["darkness."]),
    (3, "F", "But normal cameras need light. So how does it see you?", "But normal cameras need light. So how does it see you?", ["light.", "see"]),
    (4, "F", "Above the screen hides a tiny projector.", "Above the screen hides a tiny projector.", ["projector."]),
    (4, "F", "Every time you look at it, it sprays over thirty thousand dots of infrared light across your face.",
     "Every time you look at it, it sprays over 30,000 dots of infrared light across your face.", ["sprays", "30,000", "infrared"]),
    (5, "F", "But dots on their own are just dots.", "But dots on their own are just dots.", ["just", "dots."]),
    (6, "F", "On a flat wall, they stay neat and even.", "On a flat wall, they stay neat and even.", ["flat", "neat"]),
    (6, "F", "But on your face, they bend around your nose, cheeks and chin.", "But on your face, they bend around your nose, cheeks and chin.", ["bend", "nose,"]),
    (7, "F", "An infrared camera reads how the dots bend, and builds a 3D map of your face.",
     "An infrared camera reads how the dots bend, and builds a 3D map of your face.", ["camera", "3D"]),
    (7, "F", "Then it checks that map against the one it saved when you set it up.",
     "Then it checks that map against the one it saved when you set it up.", ["checks", "saved"]),
    (8, "F", "Match? Click! Unlocked, in the dark.", "Match? Click! Unlocked, in the dark.", ["Match?", "Click!", "Unlocked,"]),
    (9, "F", "That's why a photo of you can't fool it.", "That's why a photo of you can't fool it.", ["photo", "can't"]),
    (9, "F", "A flat photo has no nose for the dots to bend around!", "A flat photo has no nose for the dots to bend around!", ["no", "nose"]),
    (10, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (11, "F", "So next time you unlock in the dark, remember,", "So next time you unlock in the dark, remember...", ["dark,", "remember..."]),
]
KEYCOL = {"sprayed": "p", "30,000": "y", "single": "c", "off.": "c", "instantly.": "g", "darkness.": "p", "light.": "y",
          "see": "c", "projector.": "p", "sprays": "p", "infrared": "p", "just": "o", "dots.": "y", "flat": "c", "neat": "g",
          "bend": "y", "nose,": "o", "camera": "c", "3D": "g", "checks": "y", "saved": "c", "Match?": "y", "Click!": "g",
          "Unlocked,": "g", "photo": "o", "can't": "p", "no": "p", "nose": "y", "Like": "c", "subscribe": "r",
          "dark,": "p", "remember...": "y"}
SPOKEN_SYLLABLES = {"30,000": 4, "iPhone": 2, "3D": 2}
