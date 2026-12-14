# Day 6, Short 1 (7:00 AM): How does Bluetooth avoid crashing into other signals?
# Facts (checked 14 Dec 2026): Bluetooth works in the 2.4 GHz ISM band (2.402 to 2.480 GHz used) (Bluetooth SIG tech overview);
# Bluetooth and IEEE 802.11 WLAN both operate in the 2.4 GHz ISM band and can interfere with each other (MathWorks, "Bluetooth-WLAN
# coexistence"); Bluetooth Classic (BR/EDR) streams data over 79 channels, 1 MHz wide (Bluetooth SIG; Electronics Notes; MathWorks);
# its hopping rate is 1,600 hops per second (Electronics Notes; MathWorks: "1600 hops/sec"), so "up to 1,600 times a second";
# a channel is selected at each transmission or reception event (Wikipedia, "Asynchronous connection-oriented logical transport");
# every ACL data packet is acknowledged and a corrupted one is sent again (RF Wireless World, Bluetooth ARQ); adaptive frequency
# hopping, added in version 1.2, excludes channels with high interference, such as Wi-Fi (Electronics Notes; MathWorks: one 802.11b
# signal covers 22 of the 79 channels). The name: King Harald "Bluetooth" Gormsson, who united Denmark and Norway in 958; Jim Kardach
# of Intel suggested it as a temporary code name; the logo is a bind rune of the Younger Futhark runes Hagall and Bjarkan, Harald's
# initials (bluetooth.com, "Origin of the Bluetooth name"). The video does not show the Bluetooth logo itself, only the two runes.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Your earbuds, the Wi-Fi, and your neighbour's speaker can all share the same airwaves.",
     "Your earbuds, the Wi-Fi, and your neighbour's speaker can all share the same airwaves.", ["earbuds,", "Wi-Fi,", "speaker", "same"]),
    (1, "F", "So why don't they crash?", "So why don't they crash?", ["crash?"]),
    (2, "F", "Picture a busy bus, full of phones, earbuds and watches, all chatting at once.",
     "Picture a busy bus, full of phones, earbuds and watches, all chatting at once.", ["busy", "chatting", "once."]),
    (3, "F", "So how does your music squeeze through?", "So how does your music squeeze through?", ["music", "squeeze"]),
    (4, "F", "Classic Bluetooth splits its radio band into seventy-nine narrow channels, like lanes on a road.",
     "Classic Bluetooth splits its radio band into 79 narrow channels, like lanes on a road.", ["Bluetooth", "79", "channels,", "lanes"]),
    (5, "F", "But it never stays in one lane.", "But it never stays in one lane.", ["never", "one"]),
    (5, "F", "It hops to a new channel, up to sixteen hundred times a second!", "It hops to a new channel, up to 1,600 times a second!",
     ["hops", "1,600"]),
    (6, "F", "Your phone and earbuds follow the same hopping pattern, so they jump together, in perfect step.",
     "Your phone and earbuds follow the same hopping pattern, so they jump together, in perfect step.", ["same", "together,", "perfect"]),
    (7, "F", "If a lane is busy, only a tiny piece of your song gets hit, and Bluetooth just sends it again.",
     "If a lane is busy, only a tiny piece of your song gets hit, and Bluetooth just sends it again.", ["busy,", "tiny", "again."]),
    (8, "F", "Newer Bluetooth even learns which lanes the Wi-Fi is using, and skips them!",
     "Newer Bluetooth even learns which lanes the Wi-Fi is using, and skips them!", ["learns", "Wi-Fi", "skips"]),
    (9, "F", "And the name? It comes from a Viking king, Harald Bluetooth, who united Denmark and Norway over a thousand years ago!",
     "And the name? It comes from a Viking king, Harald Bluetooth, who united Denmark and Norway over 1,000 years ago!",
     ["name?", "Viking", "king,", "Harald", "1,000"]),
    (10, "F", "Look at the Bluetooth symbol on your phone. It's his initials, H and B, in Viking runes!",
     "Look at the Bluetooth symbol on your phone. It's his initials, H and B, in Viking runes!", ["symbol", "initials,", "H", "B,", "runes!"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time your music plays on a crowded bus, remember...", "So next time your music plays on a crowded bus, remember...",
     ["music", "crowded", "remember..."]),
]
KEYCOL = {"earbuds,": "c", "Wi-Fi,": "y", "speaker": "p", "same": "g", "crash?": "r", "busy": "o", "chatting": "y", "once.": "r",
          "music": "p", "squeeze": "y", "Bluetooth": "c", "79": "y", "channels,": "c", "lanes": "g", "never": "r", "one": "y",
          "hops": "c", "1,600": "y", "together,": "g", "perfect": "y", "busy,": "r", "tiny": "c", "again.": "g", "learns": "p",
          "Wi-Fi": "y", "skips": "g", "name?": "y", "Viking": "o", "king,": "y", "Harald": "c", "1,000": "y", "symbol": "c",
          "initials,": "y", "H": "o", "B,": "o", "runes!": "g", "Like": "c", "subscribe": "r", "crowded": "o", "remember...": "c"}
SPOKEN_SYLLABLES = {"79": 4, "1,600": 4, "1,000": 3, "Wi-Fi,": 2, "Wi-Fi": 2, "neighbour's": 2, "don't": 1, "It's": 1, "H": 1, "B,": 1,
                    "Harald": 2, "Bluetooth": 2, "Bluetooth,": 2, "Picture": 2, "earbuds": 2, "earbuds,": 2}
