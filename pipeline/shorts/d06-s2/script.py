# Day 6, Short 2 (7:30 PM): Why can't someone copy your card by tapping it?
# Facts (checked 15 Dec 2026): a contactless card makes "a unique cryptogram for each authorization", "based on data from the
# POS terminal and data stored on the payment device" and "cryptographic keys stored on the payment device"; "an Unpredictable
# Number is used to provide freshness"; the cryptogram is validated "by either the contactless reader or by the issuer", and
# "its reuse can be detected"; the CVC2 on the back "is not present in the data on the chip" and the name must not be in the
# transaction data (Mastercard Contactless Security Fact Sheet). The terminal generates the unpredictable number; the card's
# cryptogram (a MAC) covers the amount, currency, date and unpredictable number plus a transaction counter, and is "calculated
# using a symmetric key stored in the card and shared with the bank"; "the issuer ... checks the ARQC" (Bond, Murdoch, Anderson
# et al., "Chip and Skim", University of Cambridge, 2014); contactless uses "the same security as contact chip cards" (Visa).
# The one-time code is unique to each transaction and cannot be reused, and the card's key is never transmitted (EMVCo and
# Visa pages, checked 13 Dec for d05-long chapter 3). Skimming: a Which? test in 2015 got "only ... the card number
# and expiry date (not the three digit security code)", with the card touched against the reader (Which?, Mar 2026), hence
# "might grab your card number". Phone wallets: "Neither Apple nor your device sends your actual payment card number"; they send
# a Device Account Number and "a transaction-specific dynamic security code" (Apple Pay security overview); Google Wallet makes
# "a device-specific virtual account number, or device token ... so your real card number isn't ... shared with merchants"
# (Google, 2024); a token replaces the card number "with a unique alternative value" (EMVCo); "most" because not every wallet
# was checked. Receipts: "The last four digits of the Device Account Number will appear on customer receipts instead of the
# last four digits of the card number" (ASB Bank, Apple Pay merchant help); some receipts still show the card's own digits,
# hence "might not match".
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "When you tap to pay, your card sends its details through the air.",
     "When you tap to pay, your card sends its details through the air.", ["tap", "details", "air."]),
    (1, "F", "So can't someone just copy them?", "So can't someone just copy them?", ["copy", "them?"]),
    (2, "F", "You tap for a snack. Beep! Done.", "You tap for a snack. Beep! Done.", ["snack.", "Beep!", "Done."]),
    (3, "F", "But what if a sneaky gadget recorded that tap? Could it pay with your card later?",
     "But what if a sneaky gadget recorded that tap? Could it pay with your card later?", ["sneaky", "recorded", "later?"]),
    (4, "F", "Here's the clever part. Inside the chip is a secret key.", "Here's the clever part. Inside the chip is a secret key.",
     ["clever", "secret", "key."]),
    (4, "F", "It never leaves the chip, not even when you tap.", "It never leaves the chip, not even when you tap.", ["never", "leaves"]),
    (5, "F", "Every tap, the chip uses that key to make a brand-new code, just for that one payment.",
     "Every tap, the chip uses that key to make a brand-new code, just for that one payment.", ["Every", "brand-new", "code,", "one"]),
    (6, "F", "It's mixed from the payment's details, like the amount, and a random number from the card machine.",
     "It's mixed from the payment's details, like the amount, and a random number from the card machine.", ["mixed", "amount,", "random"]),
    (7, "F", "Your bank checks the code, so it knows your real card was there.", "Your bank checks the code, so it knows your real card was there.",
     ["bank", "checks", "real"]),
    (8, "F", "So a recorded code is useless. It only works once!", "So a recorded code is useless. It only works once!",
     ["recorded", "useless.", "once!"]),
    (8, "F", "A gadget might grab your card number, but without the key, it can't make new codes.",
     "A gadget might grab your card number, but without the key, it can't make new codes.", ["number,", "without", "key,", "codes."]),
    (9, "F", "Most phone wallets go further. They don't even send your real card number.",
     "Most phone wallets go further. They don't even send your real card number.", ["further.", "don't", "real"]),
    (9, "F", "They send a stand-in number instead, called a token.", "They send a stand-in number instead, called a token.",
     ["stand-in", "token."]),
    (10, "F", "Pay with a phone, then check the receipt. The last four digits might not match your card!",
     "Pay with a phone, then check the receipt. The last 4 digits might not match your card!", ["receipt.", "4", "match"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time someone asks you...", "So next time someone asks you...", ["someone", "asks"]),
]
KEYCOL = {"tap": "c", "details": "y", "air.": "c", "copy": "p", "them?": "y", "snack.": "o", "Beep!": "y", "Done.": "g",
          "sneaky": "p", "recorded": "r", "later?": "y", "clever": "g", "secret": "p", "key.": "y", "never": "r", "leaves": "r",
          "Every": "c", "brand-new": "y", "code,": "p", "one": "y", "mixed": "c", "amount,": "g", "random": "y", "bank": "c",
          "checks": "g", "real": "g", "useless.": "r", "once!": "y", "number,": "y", "without": "r", "key,": "y", "codes.": "g",
          "further.": "y", "don't": "r", "stand-in": "y", "token.": "g", "receipt.": "c", "4": "y", "match": "r",
          "Like": "c", "subscribe": "r", "someone": "c", "asks": "y"}
SPOKEN_SYLLABLES = {"can't": 1, "Here's": 1, "It's": 1, "it's": 1, "brand-new": 2, "payment's": 2, "don't": 1, "stand-in": 2,
                    "4": 1, "receipt.": 2, "useless.": 2, "codes.": 1, "someone": 2, "Done.": 1, "machine.": 2}
