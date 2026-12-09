# Day 1, Short 1 (7:00 AM): How does a TV remote talk to your TV?
VOICES = {"F": ("af_heart", 0.9)}

# (beat, speaker, tts text, caption text, key words in caption)
SCRIPT = [
    (1, "F", "Your TV remote has a secret light.", "Your TV remote has a secret light...", ["secret"]),
    (1, "F", "And you have never seen it shine.", "and you have never seen it shine.", ["never"]),
    (2, "F", "One tiny press, and a TV across the room obeys.", "One tiny press, and a TV across the room obeys.", ["obeys."]),
    (2, "F", "No wire. No touch.", "No wire. No touch.", ["wire.", "touch."]),
    (3, "F", "So how does a message fly through thin air?", "So how does a message fly through thin air?", ["air?"]),
    (4, "F", "Crack it open, and right at the tip sits a tiny light, called an infrared LED.",
     "Crack it open, and right at the tip sits a tiny light, called an infrared LED.", ["open,", "infrared"]),
    (5, "F", "It shines a light your eyes simply cannot see.", "It shines a light your eyes simply cannot see.", ["cannot"]),
    (6, "F", "But a light that's just on can't say volume up, or channel five.",
     "But a light that's just on can't say “volume up” or “channel five”.", ["can't", "“volume", "“channel"]),
    (7, "F", "So it blinks.", "So it blinks.", ["blinks."]),
    (7, "F", "Tens of thousands of flickers every second, in a secret pattern, like super-fast Morse code.",
     "Tens of thousands of flickers every second, in a secret pattern, like super-fast Morse code.", ["thousands", "secret", "Morse"]),
    (7, "F", "Every button has its own code.", "Every button has its own code.", ["own"]),
    (8, "F", "A tiny sensor on your TV catches the flashes, decodes the pattern, and does exactly what you asked.",
     "A tiny sensor on your TV catches the flashes, decodes the pattern, and does exactly what you asked.", ["sensor", "decodes", "exactly"]),
    (9, "F", "That's why a cushion in the way can stop it dead.", "That's why a cushion in the way can stop it dead.", ["cushion", "dead."]),
    (9, "F", "The light has to reach the TV.", "The light has to reach the TV.", ["reach"]),
    (10, "F", "Want proof? Point your remote at your phone's front camera, and press a button.",
     "Want proof? Point your remote at your phone's front camera, and press a button.", ["proof?", "camera,"]),
    (10, "F", "Many phones can see what your eyes can't.", "Many phones can see what your eyes can't.", ["see"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "And remember, every time you press a button,", "And remember, every time you press a button...", ["remember,"]),
]
KEYCOL = {"secret": "y", "never": "p", "obeys.": "g", "wire.": "c", "touch.": "c", "air?": "y", "open,": "o", "infrared": "p",
          "cannot": "p", "can't": "o", "“volume": "c", "“channel": "c", "blinks.": "y", "thousands": "g", "Morse": "c",
          "own": "y", "sensor": "c", "decodes": "g", "exactly": "y", "cushion": "o", "dead.": "p", "reach": "g",
          "proof?": "y", "camera,": "c", "see": "p", "remember,": "y", "Like": "c", "subscribe": "r"}

SPOKEN_SYLLABLES = {"TV": 2, "LED.": 3, "LED": 3, "Morse": 1, "super-fast": 3}
