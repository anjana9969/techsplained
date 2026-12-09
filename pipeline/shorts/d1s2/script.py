# Day 1, Short 2 (7:30 PM): Why does your screen go dark at your ear?
VOICES = {"F": ("af_heart", 0.9)}

# (beat, speaker, tts text, caption text, key words in caption)
SCRIPT = [
    (1, "F", "Your phone plays a secret game of catch.", "Your phone plays a secret game of catch...", ["secret", "catch..."]),
    (1, "F", "With your face.", "with your face.", ["face."]),
    (2, "F", "Lift it to your ear on a call, and the screen goes black.",
     "Lift it to your ear on a call, and the screen goes black.", ["ear", "black."]),
    (2, "F", "Your cheek squashes the glass, but nothing gets pressed.",
     "Your cheek squashes the glass, but nothing gets pressed.", ["squashes", "nothing"]),
    (3, "F", "So how does your phone know your face is there?", "So how does your phone know your face is there?", ["know", "there?"]),
    (4, "F", "Look closely at the top. Hiding there is a tiny sensor, with its own little light, called infrared.",
     "Look closely at the top. Hiding there is a tiny sensor, with its own little light, called infrared.",
     ["top.", "sensor,", "infrared."]),
    (5, "F", "It's the same invisible light your TV remote uses.", "It's the same invisible light your TV remote uses.",
     ["same", "invisible", "remote"]),
    (6, "F", "When nothing's near, the light flies off into the room, and never comes back.",
     "When nothing's near, the light flies off into the room, and never comes back.", ["nothing's", "never"]),
    (7, "F", "But bring your ear close, and the light bounces off your skin, right back into a tiny detector.",
     "But bring your ear close, and the light bounces off your skin, right back into a tiny detector.",
     ["close,", "bounces", "detector."]),
    (8, "F", "Lots of light coming back means something is close.", "Lots of light coming back means something is close.",
     ["Lots", "close."]),
    (8, "F", "So the phone shuts the touchscreen off, and your cheek can't press a thing.",
     "So the phone shuts the touchscreen off, and your cheek can't press a thing.", ["off,", "can't"]),
    (9, "F", "Pull the phone away, the bounce disappears, and the screen wakes right up.",
     "Pull the phone away, the bounce disappears, and the screen wakes right up.", ["away,", "disappears,", "wakes"]),
    (10, "F", "Try it! On your next call, cover the top of your phone with a finger.",
     "Try it! On your next call, cover the top of your phone with a finger.", ["Try", "finger."]),
    (10, "F", "Watch the screen go dark!", "Watch the screen go dark!", ["dark!"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "And remember, every time you take a call,", "And remember, every time you take a call...", ["remember,"]),
]
KEYCOL = {"secret": "y", "catch...": "c", "face.": "p", "ear": "c", "black.": "p", "squashes": "o", "nothing": "y",
          "know": "c", "there?": "y", "top.": "y", "sensor,": "c", "infrared.": "p", "same": "y", "invisible": "p",
          "remote": "c", "nothing's": "o", "never": "p", "close,": "c", "bounces": "y", "detector.": "g",
          "Lots": "y", "close.": "c", "off,": "p", "can't": "o", "away,": "c", "disappears,": "p", "wakes": "g",
          "Try": "y", "finger.": "c", "dark!": "p", "Like": "c", "subscribe": "r", "remember,": "y"}
SPOKEN_SYLLABLES = {"touchscreen": 2, "nothing's": 2}
