# Day 5 long video, chapter 3: the one-time code that stops copying.
# Facts (checked 13 Dec 2026): a one-time security code (cryptogram) is generated for every transaction; it is unique to each
# transaction and cannot be reused (EMVCo contactless and contact chip pages); each card has its own unique built-in secret
# key used to generate the cryptograms, no two cards share a key, and the key is never transmitted; the network can detect
# and reject any attempt to use the same payment information more than once (Visa contactless paper); the issuer verifies the
# code (Apple Pay security overview describes the bank checking the dynamic security code).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter three: the one-time code.", "Chapter three: the one-time code.", ["three:", "one-time", "code."]),
    (2, "F", "So, if your card sends its details through the air, couldn't someone copy them, and pay with them later?",
     "So, if your card sends its details through the air, couldn't someone copy them, and pay with them later?", ["air,", "copy", "later?"]),
    (3, "F", "That's where the chip gets clever.", "That's where the chip gets clever.", ["chip", "clever."]),
    (4, "F", "Every time you tap, it makes a brand-new code, just for that one payment.",
     "Every time you tap, it makes a brand-new code, just for that one payment.", ["Every", "brand-new", "code,", "one"]),
    (5, "F", "To make it, the chip uses a secret key that's locked inside, and is never sent out.",
     "To make it, the chip uses a secret key that's locked inside, and is never sent out.", ["key", "locked", "never"]),
    (6, "F", "Your bank checks the code, so it knows the real card was there.", "Your bank checks the code, so it knows the real card was there.",
     ["bank", "checks", "real"]),
    (7, "F", "And each code only works once. Try to use a copied code again, and the payment gets turned down.",
     "And each code only works once. Try to use a copied code again, and the payment gets turned down.", ["once.", "copied", "turned", "down."]),
    (8, "F", "It's like a ticket that gets stamped used, the moment it's checked.", "It's like a ticket that gets stamped USED, the moment it's checked.",
     ["ticket", "USED,"]),
    (9, "F", "So a copied code is useless.", "So a copied code is useless.", ["copied", "useless."]),
]
KEYCOL = {"three:": "c", "one-time": "p", "code.": "y", "air,": "c", "copy": "p", "later?": "y", "chip": "g", "clever.": "y", "Every": "c",
          "brand-new": "y", "code,": "p", "secret": "p", "one": "y", "key": "y", "locked": "o", "never": "r", "bank": "c", "checks": "g", "real": "y",
          "once.": "y", "copied": "p", "turned": "r", "down.": "r", "ticket": "y", "USED,": "r", "useless.": "r"}
SPOKEN_SYLLABLES = {"one-time": 2, "couldn't": 2, "That's": 1, "that's": 1, "It's": 1, "it's": 1, "brand-new": 2, "USED,": 1}
