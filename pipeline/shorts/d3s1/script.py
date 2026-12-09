# Day 3, Short 1 (7:00 AM): What do the lines on a barcode mean?
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Every barcode is a secret message.", "Every barcode is a secret message.", ["secret", "message."]),
    (1, "F", "Written in black lines.", "Written in black lines.", ["lines."]),
    (2, "F", "Beep! And the price pops up, before the packet even hits your bag.",
     "Beep! And the price pops up, before the packet even hits your bag.", ["Beep!", "price"]),
    (3, "F", "So how do black lines turn into a price?", "So how do black lines turn into a price?", ["lines", "price?"]),
    (4, "F", "A barcode is really just a number.", "A barcode is really just a number.", ["number."]),
    (4, "F", "The widths of the black bars, and the white gaps between them, stand for digits.",
     "The widths of the black bars, and the white gaps between them, stand for digits.", ["widths", "gaps", "digits."]),
    (5, "F", "But the scanner can't read numbers. It only sees light.", "But the scanner can't read numbers. It only sees light.", ["can't", "light."]),
    (6, "F", "Its red light bounces brightly off the white gaps, and hardly at all off the black bars.",
     "Its red light bounces brightly off the white gaps, and hardly at all off the black bars.", ["red", "brightly", "hardly"]),
    (6, "F", "A sensor turns that bright, dark, bright pattern back into the number.",
     "A sensor turns that bright, dark, bright pattern back into the number.", ["sensor", "pattern", "number."]),
    (7, "F", "Then the shop's computer looks up that number, and finds the product, and its price.",
     "Then the shop's computer looks up that number, and finds the product, and its price.", ["computer", "product,", "price."]),
    (8, "F", "Plot twist: the price isn't in the barcode at all!", "Plot twist: the price isn't in the barcode at all!", ["twist:", "isn't"]),
    (8, "F", "Only the product's number is.", "Only the product's number is.", ["number"]),
    (9, "F", "And the very first thing ever scanned at a shop? A pack of chewing gum, in nineteen seventy four.",
     "And the very first thing ever scanned at a shop? A pack of chewing gum, in 1974.", ["first", "gum,", "1974."]),
    (10, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (11, "F", "So next time you hear that beep, remember,", "So next time you hear that beep, remember...", ["beep,", "remember..."]),
]
KEYCOL = {"secret": "y", "message.": "c", "lines.": "p", "Beep!": "y", "price": "g", "lines": "c", "price?": "y",
          "number.": "y", "widths": "c", "gaps": "p", "digits.": "g", "can't": "o", "light.": "y", "red": "r",
          "brightly": "y", "hardly": "p", "sensor": "c", "pattern": "y", "computer": "c", "product,": "y",
          "price.": "g", "twist:": "p", "isn't": "o", "number": "y", "first": "c", "gum,": "p", "1974.": "y",
          "Like": "c", "subscribe": "r", "beep,": "y", "remember...": "c"}
SPOKEN_SYLLABLES = {"1974.": 6, "shop's": 1}
