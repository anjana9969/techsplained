# Day 3 long video, chapter 3: hot and cold spots, and why the plate spins.
# Facts (checked 12 Dec 2026): standing waves from waves reflecting (Chem 13 News letter, Univ. of Waterloo); the peaks
# and troughs stay in the same place; stop the plate turning and the chocolate melts in spots 6 cm apart, half the
# wavelength, so the wavelength is 12 cm; 12 cm x 2,450,000,000 = 29,400,000,000 cm/s (OpenLearn, The Open University);
# when the plate turns the melt points spread across the bar so it warms evenly (OpenLearn); uneven heating, allow time
# for the heat to spread (ARPANSA).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter three: hot spots, and the spinning plate.", "Chapter three: hot spots, and the spinning plate.", ["three:", "hot", "spinning"]),
    (2, "F", "Ever had leftovers that were boiling hot in one bite, and still cold in the next?",
     "Ever had leftovers that were boiling hot in one bite, and still cold in the next?", ["boiling", "cold"]),
    (3, "F", "Inside the box, the waves bounce off the metal walls, and run into each other.",
     "Inside the box, the waves bounce off the metal walls, and run into each other.", ["bounce", "walls,", "other."]),
    (4, "F", "Where they add up, you get hot spots. Where they cancel out, cold spots.",
     "Where they add up, you get hot spots. Where they cancel out, cold spots.", ["add", "hot", "cancel", "cold"]),
    (5, "F", "And those spots stay in the same places.", "And those spots stay in the same places.", ["stay", "same"]),
    (6, "F", "So the plate moves the food instead, carrying every part through the hot spots, and out again.",
     "So the plate moves the food instead, carrying every part through the hot spots, and out again.", ["plate", "moves", "every", "out"]),
    (7, "F", "You can even see the hot spots for yourself.", "You can even see the hot spots for yourself.", ["see", "yourself."]),
    (8, "F", "With an adult's help, stop the plate from turning, and warm a bar of chocolate, just until it starts to melt.",
     "With an adult's help, stop the plate from turning, and warm a bar of chocolate, just until it starts to melt.", ["adult's", "stop", "chocolate,", "melt."]),
    (9, "F", "Melted spots appear, about six centimeters apart.", "Melted spots appear, about 6 centimetres apart.", ["Melted", "6"]),
    (10, "F", "That gap is half a wave, so each whole wave is about twelve centimeters long.",
     "That gap is half a wave, so each whole wave is about 12 centimetres long.", ["half", "whole", "12"]),
    (11, "F", "Your microwave makes about two point four five billion waves a second.",
     "Your microwave makes about 2.45 billion waves a second.", ["2.45", "billion"]),
    (11, "F", "Multiply that by twelve centimeters, and you get about three hundred thousand kilometers per second!",
     "Multiply that by 12 centimetres, and you get about 300,000 kilometres per second!", ["Multiply", "12", "300,000"]),
    (12, "F", "That's the speed of light, measured with chocolate!", "That's the speed of light, measured with chocolate!", ["speed", "light,", "chocolate!"]),
    (13, "F", "So when you heat leftovers, stir them halfway, and let them stand for a minute, so the heat can spread.",
     "So when you heat leftovers, stir them halfway, and let them stand for a minute, so the heat can spread.", ["stir", "stand", "spread."]),
]
KEYCOL = {"three:": "c", "hot": "o", "spinning": "y", "boiling": "o", "cold": "c", "bounce": "y", "walls,": "c", "other.": "o",
          "add": "y", "cancel": "p", "stay": "y", "same": "c", "plate": "c", "moves": "y", "every": "g", "out": "o", "see": "y",
          "yourself.": "c", "adult's": "g", "stop": "r", "chocolate,": "o", "melt.": "y", "Melted": "o", "6": "y", "half": "c",
          "whole": "y", "12": "o", "2.45": "y", "billion": "y", "Multiply": "c", "300,000": "g", "speed": "y", "light,": "y",
          "chocolate!": "o", "stir": "c", "stand": "y", "spread.": "g"}
SPOKEN_SYLLABLES = {"6": 1, "12": 1, "2.45": 7, "300,000": 5, "adult's": 2, "That's": 1, "centimetres": 4, "kilometres": 4}
