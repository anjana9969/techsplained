# Day 5 long video, chapter 5: tap limits, and when you still need a PIN.
# Facts (checked 13 Dec 2026): UK contactless card payments up to GBP 100 need no PIN; above GBP 100 you insert the card and
# type your PIN; after several consecutive contactless uses you might be asked for chip and PIN as an extra security step;
# contactless limits through digital wallets may be higher; you are protected against fraud loss if you tell the bank as
# soon as you realise the card is missing (Lloyds Bank; Santander UK; Monzo: the GBP 100 single-payment limit stays);
# phone wallets need Face ID, Touch ID or a passcode before paying (Apple). Limits differ by country and bank.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter five: when you still need your PIN.", "Chapter five: when you still need your PIN.", ["five:", "still", "PIN."]),
    (2, "F", "Because tapping doesn't need your PIN, banks set a limit on how much one tap can pay.",
     "Because tapping doesn't need your PIN, banks set a limit on how much one tap can pay.", ["PIN,", "limit"]),
    (3, "F", "In the UK, for example, it's one hundred pounds. Pay more, and you put your card in, and type your PIN.",
     "In the UK, for example, it's £100. Pay more, and you put your card in, and type your PIN.", ["£100.", "more,", "PIN."]),
    (3, "F", "Other countries and banks set their own limits.", "Other countries and banks set their own limits.", ["own", "limits."]),
    (4, "F", "And after several taps in a row, the machine may ask for your PIN anyway, just to check it's really you.",
     "And after several taps in a row, the machine may ask for your PIN anyway, just to check it's really you.", ["several", "row,", "PIN", "really"]),
    (5, "F", "Phone wallets often allow more, because you've already proved it's you, just by unlocking your phone.",
     "Phone wallets often allow more, because you've already proved it's you, just by unlocking your phone.", ["more,", "proved", "unlocking"]),
    (6, "F", "And if your card ever goes missing, tell your bank right away, so they can block it.",
     "And if your card ever goes missing, tell your bank right away, so they can block it.", ["missing,", "right", "block"]),
]
KEYCOL = {"five:": "c", "still": "y", "PIN.": "g", "PIN,": "g", "limit": "o", "£100.": "y", "more,": "o", "own": "c", "limits.": "c",
          "several": "y", "row,": "y", "PIN": "g", "really": "c", "proved": "g", "unlocking": "c", "missing,": "r", "right": "y", "block": "r"}
SPOKEN_SYLLABLES = {"doesn't": 2, "PIN,": 1, "it's": 1, "£100.": 4, "UK,": 2, "you've": 1, "PIN.": 1, "PIN": 1}
