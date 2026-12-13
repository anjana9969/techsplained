# Day 5 long video, chapter 2: powering a card with no battery.
# Facts (checked 13 Dec 2026): credit and debit cards have copper wire laid into the card body as the antenna, 4 windings in
# all inspected cards (Roland and Hoelzl, "Evaluation of Contactless Smartcard Antennas", 2015); NFC uses inductive coupling
# between two nearby loop antennas, like an air-core transformer; the initiator's field can power a passive target such as a
# card; the target draws its operating power from the reader's magnetic field and communicates by modulating that field
# (Wikipedia "Near-field communication"); the device usually needs no battery, harvesting power from the reader (NFC Forum);
# the reader receives the card details in less than half a second (Visa contactless paper; card-brand specs: under half a second).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter two: a card with no battery.", "Chapter two: a card with no battery.", ["two:", "no", "battery."]),
    (2, "F", "Hidden inside the plastic is a loop of thin copper wire, wound around a few times.",
     "Hidden inside the plastic is a loop of thin copper wire, wound around a few times.", ["Hidden", "copper", "wound"]),
    (2, "F", "That's the card's antenna.", "That's the card's antenna.", ["antenna."]),
    (3, "F", "The machine has a coil of wire too. Electricity rushing back and forth through it makes an invisible magnetic field.",
     "The machine has a coil of wire too. Electricity rushing back and forth through it makes an invisible magnetic field.",
     ["coil", "back", "forth", "magnetic", "field."]),
    (4, "F", "Bring the card close, and that flipping field pushes electricity around the card's loop.",
     "Bring the card close, and that flipping field pushes electricity around the card's loop.", ["close,", "flipping", "pushes", "loop."]),
    (4, "F", "It's the same trick a wireless phone charger uses.", "It's the same trick a wireless phone charger uses.", ["wireless", "charger"]),
    (5, "F", "That little bit of power wakes up the chip, just long enough for a quick chat with the machine.",
     "That little bit of power wakes up the chip, just long enough for a quick chat with the machine.", ["wakes", "chip,", "chat"]),
    (6, "F", "The chip answers by making tiny changes to the machine's own field, and the machine reads those changes.",
     "The chip answers by making tiny changes to the machine's own field, and the machine reads those changes.", ["answers", "changes", "reads"]),
    (7, "F", "Reading your card usually takes less than half a second!", "Reading your card usually takes less than half a second!",
     ["less", "half"]),
    (8, "F", "Pull the card away, and the power is gone. That's why your card never needs charging.",
     "Pull the card away, and the power is gone. That's why your card never needs charging.", ["away,", "gone.", "never", "charging."]),
]
KEYCOL = {"two:": "c", "no": "r", "battery.": "r", "Hidden": "p", "copper": "o", "wound": "y", "antenna.": "y", "coil": "o", "back": "y",
          "forth": "y", "magnetic": "c", "field.": "c", "close,": "y", "flipping": "c", "pushes": "y", "loop.": "o", "wireless": "g",
          "charger": "g", "wakes": "y", "chip,": "g", "chat": "c", "answers": "p", "changes": "y", "reads": "c", "less": "g",
          "half": "g", "away,": "o", "gone.": "r", "never": "y", "charging.": "g"}
SPOKEN_SYLLABLES = {"That's": 1, "card's": 1, "It's": 1, "machine's": 2, "Electricity": 5}
