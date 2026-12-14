# Day 7 long video outro: recap, subscribe line, question for the comments.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "So: satellites keep calling out the time, your phone turns each delay into a distance, and four of them pin down where you are, and fix your phone's clock.",
     "So: satellites keep calling out the time, your phone turns each delay into a distance, and 4 of them pin down where you are, and fix your phone's clock.",
     ["time,", "distance,", "4", "clock."]),
    (2, "F", "Einstein keeps the clocks honest, and Wi-Fi helps when the sky is hidden.", "Einstein keeps the clocks honest, and Wi-Fi helps when the sky is hidden.",
     ["Einstein", "honest,", "Wi-Fi"]),
    (3, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (4, "F", "What's the most remote place your map has ever found you?", "What's the most remote place your map has ever found you?", ["remote", "found"]),
    (4, "F", "Tell me in the comments!", "Tell me in the comments!", ["comments!"]),
]
KEYCOL = {"time,": "y", "distance,": "c", "4": "g", "clock.": "p", "Einstein": "o", "honest,": "y", "Wi-Fi": "g", "Like": "c",
          "subscribe": "r", "remote": "y", "found": "c", "comments!": "c"}
SPOKEN_SYLLABLES = {"4": 1, "phone's": 1, "What's": 1, "Wi-Fi": 2}
