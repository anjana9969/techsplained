# Day 5 long video, chapter 4: phones and watches use tokens instead of your card number.
# Facts (checked 13 Dec 2026): NFC is built into smartwatches as well as phones (NFC Forum); consumers wave or tap their
# device on the terminal (EMVCo); Apple Pay doesn't store the original card number and neither Apple nor the device sends
# the actual card number: the Secure Element gives the terminal a Device Account Number and a transaction-specific dynamic
# security code; in-store payments need Face ID, Touch ID or the passcode (except Express Mode); Lost Mode suspends Apple Pay
# instead of cancelling the cards (Apple Pay security and privacy overview, Apple Support); a payment token is a stand-in for
# the card number (EMVCo Payment Tokenisation).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter four: phones and watches.", "Chapter four: phones and watches.", ["four:", "phones", "watches."]),
    (2, "F", "Phones and smartwatches can pay with a tap too, using the same kind of radio.",
     "Phones and smartwatches can pay with a tap too, using the same kind of radio.", ["smartwatches", "tap", "same"]),
    (3, "F", "But most phone and watch wallets go one step further: they don't even send your real card number.",
     "But most phone and watch wallets go one step further: they don't even send your real card number.", ["further:", "don't", "real"]),
    (4, "F", "When you add your card, a stand-in number is made just for that device. It's called a token.",
     "When you add your card, a stand-in number is made just for that device. It's called a token.", ["stand-in", "device.", "token."]),
    (5, "F", "Each payment also comes with its own one-time code, just like a card.", "Each payment also comes with its own one-time code, just like a card.",
     ["one-time", "code,"]),
    (6, "F", "So the shop never even sees your real card number.", "So the shop never even sees your real card number.", ["never", "real"]),
    (7, "F", "And before it pays, your phone usually checks it's really you, with your face, your fingerprint, or a passcode.",
     "And before it pays, your phone usually checks it's really you, with your face, your fingerprint, or a passcode.", ["face,", "fingerprint,", "passcode."]),
    (8, "F", "If your phone gets lost, the token can be switched off, without cancelling your real card.",
     "If your phone gets lost, the token can be switched off, without cancelling your real card.", ["lost,", "switched", "off,", "real"]),
]
KEYCOL = {"four:": "c", "phones": "o", "watches.": "o", "smartwatches": "o", "tap": "c", "same": "y", "further:": "y", "don't": "r",
          "real": "g", "stand-in": "y", "device.": "c", "token.": "y", "one-time": "p", "code,": "p", "never": "r", "face,": "c",
          "fingerprint,": "c", "passcode.": "c", "lost,": "r", "switched": "y", "off,": "y"}
SPOKEN_SYLLABLES = {"don't": 1, "It's": 1, "it's": 1, "stand-in": 2, "one-time": 2, "smartwatches": 3}
