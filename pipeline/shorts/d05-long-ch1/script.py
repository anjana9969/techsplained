# Day 5 long video, chapter 1: NFC, the radio that only works up close.
# Facts (checked 13 Dec 2026): NFC is the technology behind tap to pay and operates at 13.56 MHz; typical range is less than
# 4 cm and the short range makes eavesdropping difficult (NFC Forum); the device must be less than 4 cm from the terminal and
# the payment must be started by the merchant (Visa contactless paper); NFC works over 4 cm or less (Wikipedia).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter one: the radio that only works up close.", "Chapter one: the radio that only works up close.", ["one:", "radio", "close."]),
    (2, "F", "Tap to pay uses a kind of radio called N F C, short for near field communication.",
     "Tap to pay uses a kind of radio called NFC, short for near field communication.", ["radio", "NFC,", "near", "field"]),
    (3, "F", "The machine sends out a radio signal that flips back and forth thirteen point five six million times a second.",
     "The machine sends out a radio signal that flips back and forth 13.56 million times a second.", ["signal", "flips", "13.56", "million"]),
    (4, "F", "But unlike Wi-Fi, N F C only works up close: usually within about four centimeters.",
     "But unlike Wi-Fi, NFC only works up close: usually within about 4 centimetres.", ["Wi-Fi,", "close:", "4"]),
    (5, "F", "Move the card further away, and the conversation simply stops.", "Move the card further away, and the conversation simply stops.",
     ["further", "stops."]),
    (6, "F", "And that tiny range is on purpose.", "And that tiny range is on purpose.", ["tiny", "purpose."]),
    (7, "F", "You have to bring your card right up to the machine, and the shop has to start the payment first.",
     "You have to bring your card right up to the machine, and the shop has to start the payment first.", ["right", "shop", "first."]),
    (7, "F", "So just walking past a card machine won't make you pay.", "So just walking past a card machine won't make you pay.", ["walking", "won't"]),
    (8, "F", "It also makes it much harder for anyone far away to listen in.", "It also makes it much harder for anyone far away to listen in.",
     ["harder", "listen"]),
    (9, "F", "But to send a signal, you need power. And a card has no battery.", "But to send a signal, you need power. And a card has no battery.",
     ["power.", "no", "battery."]),
]
KEYCOL = {"one:": "c", "radio": "c", "close.": "y", "NFC,": "y", "near": "c", "field": "c", "signal": "c", "flips": "y", "13.56": "g",
          "million": "g", "Wi-Fi,": "p", "close:": "y", "4": "y", "further": "o", "stops.": "r", "tiny": "y", "purpose.": "g", "right": "y",
          "shop": "c", "first.": "g", "walking": "o", "won't": "r", "harder": "g", "listen": "p", "power.": "y", "no": "r", "battery.": "r"}
SPOKEN_SYLLABLES = {"NFC,": 3, "NFC": 3, "13.56": 5, "4": 1, "centimetres.": 4, "Wi-Fi,": 2, "won't": 1}
