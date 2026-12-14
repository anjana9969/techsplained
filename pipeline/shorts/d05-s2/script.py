# Day 5, Short 2 (7:30 PM): How does a bank card work without a battery?
# Facts (checked 14 Dec 2026): NFC works at 13.56 MHz over about 4 cm or less (Wikipedia "Near-field communication");
# NFC uses inductive coupling between two nearby loop antennas, like an air-core transformer, and an alternating magnetic
# field is the main coupling factor; the initiator's RF field can power a passive target, so cards need no battery; the target
# draws its operating power from the field and answers by modulating the incident field (Wikipedia "Near-field communication");
# NFC "can also transmit power over the connection allowing for battery-less operating modes" and has a typical range of up
# to 2 cm (NFC Forum, "NFC technology"); credit and debit cards have copper wire laid in the card body as the antenna, 4 windings
# in all inspected cards (Roland and Hoelzl, "Evaluation of Contactless Smartcard Antennas", 2015, checked 13 Dec); the card
# details reach the reader in less than half a second (Visa contactless paper, checked 13 Dec), so "less than a second" is safe.
# Wireless phone chargers work by the same inductive coupling (checked 13 Dec for the d05-long chapter 2).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Your bank card has a computer chip inside, but no battery.",
     "Your bank card has a computer chip inside, but no battery.", ["chip", "no", "battery."]),
    (1, "F", "So where does its power come from?", "So where does its power come from?", ["where", "power"]),
    (2, "F", "Tap it on the card machine, and in a blink, you've paid.", "Tap it on the card machine, and in a blink, you've paid.",
     ["Tap", "blink,", "paid."]),
    (3, "F", "But a chip can't work without electricity. So what wakes it up?",
     "But a chip can't work without electricity. So what wakes it up?", ["can't", "electricity.", "wakes"]),
    (4, "F", "Hidden inside the plastic is a loop of thin copper wire, wound round a few times.",
     "Hidden inside the plastic is a loop of thin copper wire, wound round a few times.", ["Hidden", "copper", "wound"]),
    (4, "F", "That's the card's antenna.", "That's the card's antenna.", ["antenna."]),
    (5, "F", "The card machine has a coil of wire too, and it makes an invisible magnetic field.",
     "The card machine has a coil of wire too, and it makes an invisible magnetic field.", ["coil", "invisible", "magnetic"]),
    (5, "F", "That field flips back and forth over thirteen million times every second!",
     "That field flips back and forth over 13 million times every second!", ["flips", "13", "million"]),
    (6, "F", "Bring your card close, and the flipping field pushes electricity around the copper loop.",
     "Bring your card close, and the flipping field pushes electricity around the copper loop.", ["close,", "pushes", "loop."]),
    (6, "F", "It's the same trick a wireless phone charger uses!", "It's the same trick a wireless phone charger uses!",
     ["same", "wireless", "charger"]),
    (7, "F", "That little bit of power wakes up the chip, just long enough for a quick chat.",
     "That little bit of power wakes up the chip, just long enough for a quick chat.", ["wakes", "chip,", "chat."]),
    (8, "F", "The chip answers by making tiny changes to the machine's field.",
     "The chip answers by making tiny changes to the machine's field.", ["answers", "tiny", "changes"]),
    (8, "F", "And the whole chat is usually over in less than a second!", "And the whole chat is usually over in less than a second!",
     ["whole", "less", "second!"]),
    (9, "F", "That's why you tap so close. The field fades fast, and only reaches a few centimeters.",
     "That's why you tap so close. The field fades fast, and only reaches a few centimetres.", ["close.", "fades", "few"]),
    (10, "F", "See a little wave symbol on your card? Then a copper loop is hiding inside!",
     "See a little wave symbol on your card? Then a copper loop is hiding inside!", ["See", "wave", "copper", "inside!"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time you tap and pay, remember...", "So next time you tap and pay, remember...", ["tap", "pay,", "remember..."]),
]
KEYCOL = {"chip": "g", "no": "r", "battery.": "r", "where": "y", "power": "y", "Tap": "c", "blink,": "y", "paid.": "g",
          "can't": "r", "electricity.": "y", "wakes": "g", "Hidden": "p", "copper": "o", "wound": "y", "antenna.": "y", "coil": "o",
          "invisible": "p", "magnetic": "c", "flips": "c", "13": "y", "million": "y", "close,": "y", "pushes": "y", "loop.": "o",
          "same": "g", "wireless": "g", "charger": "g", "chip,": "g", "chat.": "c", "answers": "p", "tiny": "c", "changes": "y",
          "whole": "c", "less": "g", "second!": "g", "close.": "y", "fades": "r", "few": "c", "See": "c", "wave": "y",
          "inside!": "g", "Like": "c", "subscribe": "r", "pay,": "g", "remember...": "c"}
SPOKEN_SYLLABLES = {"13": 2, "That's": 1, "card's": 1, "It's": 1, "it's": 1, "machine's": 2, "can't": 1, "you've": 1,
                    "electricity.": 5, "electricity": 5, "centimetres.": 4, "wireless": 2}
