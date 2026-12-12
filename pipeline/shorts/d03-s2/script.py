# Day 3, Short 2 (7:30 PM): Why don't microwaves escape through the glass door?
# Facts (checked 12 Dec 2026): ovens run at 2,450 MHz, wavelength about 12 cm; the holes in the door's metal screen
# are about 1 mm, so the wave is about 120 times the hole size and "can't see" the holes, while visible light
# (500 nm) is about 2,000 times smaller than the holes (HyperPhysics, Georgia State Univ.; Univ. of Illinois Physics Van).
# Lightning: the current travels through the plane's conductive outer skin and exits at another extremity such as the
# tail (Scientific American); the metal exterior keeps the electricity from reaching the inside (McGill OSS).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "You can see your food through the microwave door.", "You can see your food through the microwave door.", ["see", "door."]),
    (1, "F", "So why can't the microwaves get out?", "So why can't the microwaves get out?", ["can't", "out?"]),
    (2, "F", "Inside, invisible waves are heating your soup, and only a thin door stands between them and you.",
     "Inside, invisible waves are heating your soup, and only a thin door stands between them and you.", ["invisible", "soup,", "thin"]),
    (3, "F", "If light gets through that window, why don't the microwaves?", "If light gets through that window, why don't the microwaves?",
     ["light", "window,", "microwaves?"]),
    (4, "F", "Look closely, and you'll see a metal screen, full of tiny holes, each about a millimeter wide.",
     "Look closely, and you'll see a metal screen, full of tiny holes, each about a millimetre wide.", ["metal", "holes,", "millimetre"]),
    (5, "F", "Holes in a shield? That sounds like a terrible idea!", "Holes in a shield? That sounds like a terrible idea!", ["Holes", "terrible"]),
    (6, "F", "Here's the trick: microwaves are big.", "Here's the trick: microwaves are big.", ["trick:", "big."]),
    (6, "F", "Each wave is about twelve centimeters long, around a hundred times bigger than the holes.",
     "Each wave is about 12 centimetres long, around 100 times bigger than the holes.", ["12", "100"]),
    (6, "F", "So to a microwave, the screen is a solid wall.", "So to a microwave, the screen is a solid wall.", ["solid", "wall."]),
    (7, "F", "Light waves are thousands of times smaller than the holes, so they slip straight through, and you can watch your food.",
     "Light waves are thousands of times smaller than the holes, so they slip straight through, and you can watch your food.",
     ["Light", "smaller", "through,", "watch"]),
    (8, "F", "So the door is a wall for microwaves, and a window for light, at the same time!",
     "So the door is a wall for microwaves, and a window for light, at the same time!", ["wall", "window", "same"]),
    (9, "F", "Planes use a similar trick!", "Planes use a similar trick!", ["Planes", "trick!"]),
    (9, "F", "When lightning strikes, the electricity flows along the plane's metal skin, and the people inside stay safe.",
     "When lightning strikes, the electricity flows along the plane's metal skin, and the people inside stay safe.",
     ["lightning", "skin,", "safe."]),
    (10, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (11, "F", "So next time you peek through that door, remember,", "So next time you peek through that door, remember...", ["peek", "remember..."]),
]
KEYCOL = {"see": "y", "door.": "c", "can't": "o", "out?": "p", "invisible": "c", "soup,": "y", "thin": "p", "light": "y",
          "window,": "c", "microwaves?": "o", "metal": "c", "holes,": "y", "millimetre": "g", "Holes": "y", "terrible": "r",
          "trick:": "p", "big.": "o", "12": "o", "100": "y", "solid": "c", "wall.": "o", "Light": "y", "smaller": "g",
          "through,": "c", "watch": "y", "wall": "o", "window": "y", "same": "g", "Planes": "c", "trick!": "y",
          "lightning": "y", "skin,": "c", "safe.": "g", "Like": "c", "subscribe": "r", "peek": "y", "remember...": "c"}
SPOKEN_SYLLABLES = {"millimetre": 4, "microwaves": 3, "microwaves?": 3, "microwave": 3, "microwave,": 3, "Here's": 1, "plane's": 1,
                    "12": 1, "100": 3, "centimetres": 4}
