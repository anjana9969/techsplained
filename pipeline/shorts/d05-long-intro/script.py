# Day 5 long video (5:30 PM): How tap-to-pay works: cards, phones and watches. Part: intro.
# Facts (checked 13 Dec 2026): the reader receives the card details in less than half a second (Visa contactless paper);
# the card has a chip and no battery: it draws power from the reader's field (NFC Forum; Wikipedia "Near-field communication").
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "You tap your card on the machine for a split second, and beep! You've paid.",
     "You tap your card on the machine for a split second, and beep! You've paid.", ["tap", "split", "beep!", "paid."]),
    (2, "F", "But your card has a tiny computer chip, and no battery.", "But your card has a tiny computer chip, and no battery.", ["chip,", "no", "battery."]),
    (2, "F", "So how does it talk to the machine?", "So how does it talk to the machine?", ["talk", "machine?"]),
    (3, "F", "And if it sends your details through the air, why can't someone just copy them?",
     "And if it sends your details through the air, why can't someone just copy them?", ["air,", "copy"]),
    (4, "F", "Today, we'll find out: the radio that only works up close, how a card gets power without a battery, the one-time code that stops copying, how phones and watches hide your card number, and when you still need your PIN.",
     "Today, we'll find out: the radio that only works up close, how a card gets power without a battery, the one-time code that stops copying, how phones and watches hide your card number, and when you still need your PIN.",
     ["radio", "power", "one-time", "phones", "PIN."]),
    (5, "F", "Let's start with that radio.", "Let's start with that radio.", ["start", "radio."]),
]
KEYCOL = {"tap": "c", "split": "y", "beep!": "g", "paid.": "g", "chip,": "y", "no": "r", "battery.": "r", "talk": "c", "machine?": "y",
          "air,": "c", "copy": "p", "radio": "c", "power": "y", "one-time": "p", "phones": "o", "PIN.": "g", "start": "y", "radio.": "c"}
SPOKEN_SYLLABLES = {"You've": 1, "we'll": 1, "can't": 1, "Let's": 1, "one-time": 2, "PIN.": 1}
