# Day 7 long video, chapter 2: turning time into distance.
# Facts (checked 14 Dec 2026): GPS radio signals travel at the speed of light, more than 299,792 km per second; distance = rate x
# time, where time is the difference between the time broadcast by the satellite and the time the signal is received (GPS.gov
# "How GPS works" poster); from a satellite straight overhead at 20,200 km that is 20,200 / 299,792 = 0.067 s (arithmetic);
# receivers only listen: GPS is one-way radio navigation (NASA "What is GPS?"; NOAA: the receiver "is constantly listening");
# a clock error of one millionth of a second is 299,792,458 m/s x 0.000001 s = about 300 m of distance (arithmetic).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter two: turning time into distance.", "Chapter two: turning time into distance.", ["two:", "time", "distance."]),
    (2, "F", "GPS signals travel at the speed of light: about three hundred thousand kilometres every second.",
     "GPS signals travel at the speed of light: about 300,000 kilometres every second.", ["light:", "300,000"]),
    (3, "F", "Even so, from a satellite right above you, the signal takes about seven hundredths of a second to arrive.",
     "Even so, from a satellite right above you, the signal takes about 0.07 seconds to arrive.", ["above", "0.07"]),
    (4, "F", "Your phone compares the time written in the message with the time it actually arrives.",
     "Your phone compares the time written in the message with the time it actually arrives.", ["compares", "written", "arrives."]),
    (5, "F", "The longer the trip took, the farther away that satellite must be.", "The longer the trip took, the farther away that satellite must be.",
     ["longer", "farther"]),
    (5, "F", "Speed times time gives distance, just like working out how far a car has driven.",
     "Speed times time gives distance, just like working out how far a car has driven.", ["Speed", "time", "distance,"]),
    (6, "F", "And notice: your phone never sends anything back. It only listens!", "And notice: your phone never sends anything back. It only listens!",
     ["never", "back.", "listens!"]),
    (7, "F", "That's why timing is everything. If the clocks were off by just one millionth of a second, you'd be about three hundred metres off!",
     "That's why timing is everything. If the clocks were off by just 1 millionth of a second, you'd be about 300 metres off!",
     ["timing", "millionth", "300"]),
]
KEYCOL = {"two:": "c", "time": "y", "distance.": "g", "light:": "y", "300,000": "y", "above": "c", "0.07": "g", "compares": "c",
          "written": "p", "arrives.": "y", "longer": "o", "farther": "p", "Speed": "c", "distance,": "g", "never": "r",
          "back.": "r", "listens!": "g", "timing": "y", "millionth": "p", "300": "r"}
SPOKEN_SYLLABLES = {"GPS": 3, "300,000": 5, "0.07": 5, "That's": 1, "you'd": 1, "1": 1, "300": 3, "metres": 2, "kilometres": 4}
