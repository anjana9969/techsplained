# Day 1 long video, sensor 3: the ambient light sensor (auto-brightness).
# Facts: a photodiode makes a current in proportion to the light falling on it; phones use it to set screen
# brightness (saves power, easier on the eyes). Indoor light is a few hundred lux, daylight tens of thousands.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Sensor number three: the light sensor.", "Sensor number three: the light sensor.", ["three:", "light"]),
    (2, "F", "Step outside on a sunny day, and your screen gets brighter, all by itself.",
     "Step outside on a sunny day, and your screen gets brighter, all by itself.", ["sunny", "brighter,"]),
    (2, "F", "Walk into a dark room, and it dims right down.", "Walk into a dark room, and it dims right down.", ["dark", "dims"]),
    (3, "F", "Near the top of your screen hides a tiny light sensor.", "Near the top of your screen hides a tiny light sensor.",
     ["top", "light", "sensor."]),
    (4, "F", "When light hits it, it makes a tiny electric current. More light, more current.",
     "When light hits it, it makes a tiny electric current. More light, more current.", ["electric", "current.", "More"]),
    (5, "F", "Sunlight can be more than a hundred times brighter than your living room,",
     "Sunlight can be more than 100 times brighter than your living room,", ["Sunlight", "100", "brighter"]),
    (5, "F", "so the phone turns the screen up, to beat the glare.", "so the phone turns the screen up, to beat the glare.", ["up,", "glare."]),
    (6, "F", "And in the dark, it turns the screen down. That's easier on your eyes, and it saves battery too!",
     "And in the dark, it turns the screen down. That's easier on your eyes, and it saves battery too!", ["down.", "eyes,", "battery"]),
]
KEYCOL = {"three:": "c", "light": "y", "sunny": "y", "brighter,": "o", "dark": "p", "dims": "c", "top": "c", "sensor.": "y",
          "electric": "c", "current.": "y", "More": "g", "Sunlight": "y", "100": "o", "brighter": "y", "up,": "g", "glare.": "o",
          "down.": "c", "eyes,": "p", "battery": "g"}
SPOKEN_SYLLABLES = {"100": 3}
