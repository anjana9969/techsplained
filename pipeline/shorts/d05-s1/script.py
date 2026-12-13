# Day 5, Short 1 (7:00 AM): How does a quartz watch keep such good time?
# Facts (checked 13 Dec 2026): a quartz watch crystal vibrates at usually 32,768 Hz and the watch counts by dividing that
# by 32,768 to get one-second ticks (NIST Time and Frequency Division FAQ); 32,768 = 2 to the 15th power, so halving it
# 15 times gives 1 (arithmetic); quartz strains (expands or contracts) when a voltage is applied, and the strain reverses
# when the voltage is reversed: the piezoelectric effect (NIST "Time and Frequency from A to Z"); later quartz watches use a
# miniature, low-power tuning-fork quartz oscillator at 32,768 Hz, a stepping motor turns the hands, and the second hand
# ticks once a second to save power (Seiko Museum); a few seconds to a few dozen seconds a day was normal for high-precision
# mechanical watches (Seiko Museum); COSC-certified mechanical chronometers must average -4 to +6 seconds a day (COSC);
# the Casio F-91W (about US $20 in 1989, a little over $10 today) is accurate to within 1 second a day, Casio's claim
# (IEEE Spectrum). The first quartz wristwatch, the Seiko Quartz Astron, went on sale on 25 Dec 1969 (Seiko Museum).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "A cheap plastic watch can keep better time than many expensive wind-up watches.",
     "A cheap plastic watch can keep better time than many expensive wind-up watches.", ["cheap", "better", "expensive"]),
    (1, "F", "How?", "How?", ["How?"]),
    (2, "F", "Wind-up watches run on springs and tiny wheels, and many drift by a few seconds every day.",
     "Wind-up watches run on springs and tiny wheels, and many drift by a few seconds every day.", ["springs", "wheels,", "drift"]),
    (2, "F", "Many cheap quartz watches stay within about one second a day.",
     "Many cheap quartz watches stay within about 1 second a day.", ["quartz", "1"]),
    (3, "F", "So what's the secret inside?", "So what's the secret inside?", ["secret", "inside?"]),
    (4, "F", "A tiny quartz crystal, cut into the shape of a tuning fork.", "A tiny quartz crystal, cut into the shape of a tuning fork.",
     ["quartz", "crystal,", "tuning", "fork."]),
    (5, "F", "Quartz has a strange trick: push it with electricity, and it bends.", "Quartz has a strange trick: push it with electricity, and it bends.",
     ["trick:", "electricity,", "bends."]),
    (5, "F", "Flip the electricity, and it bends back.", "Flip the electricity, and it bends back.", ["Flip", "back."]),
    (6, "F", "So the watch keeps flipping it, and the little fork vibrates thirty-two thousand, seven hundred and sixty-eight times every second.",
     "So the watch keeps flipping it, and the little fork vibrates 32,768 times every second.", ["flipping", "vibrates", "32,768"]),
    (7, "F", "That's far too fast for a clock hand.", "That's far too fast for a clock hand.", ["far", "fast"]),
    (7, "F", "So a tiny chip keeps cutting the count in half.", "So a tiny chip keeps cutting the count in half.", ["chip", "half."]),
    (8, "F", "Halve it fifteen times, and you land on exactly one.", "Halve it 15 times, and you land on exactly 1.", ["15", "exactly", "1."]),
    (8, "F", "One tick, every second!", "1 tick, every second!", ["tick,", "second!"]),
    (9, "F", "Each tick nudges a tiny motor, and the second hand jumps forward.", "Each tick nudges a tiny motor, and the second hand jumps forward.",
     ["motor,", "jumps"]),
    (10, "F", "Look at a watch with hands. If the second hand jumps once every second, there's probably a quartz crystal inside!",
     "Look at a watch with hands. If the second hand jumps once every second, there's probably a quartz crystal inside!",
     ["Look", "jumps", "quartz", "inside!"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time a cheap watch beats a fancy one, remember...", "So next time a cheap watch beats a fancy one, remember...",
     ["cheap", "fancy", "remember..."]),
]
KEYCOL = {"cheap": "g", "better": "y", "expensive": "o", "How?": "y", "springs": "o", "wheels,": "o", "drift": "r", "quartz": "c",
          "1": "g", "secret": "p", "inside?": "y", "crystal,": "c", "tuning": "y", "fork.": "y", "trick:": "p", "electricity,": "y",
          "bends.": "c", "Flip": "p", "back.": "c", "flipping": "p", "vibrates": "y", "32,768": "g", "far": "r", "fast": "o",
          "chip": "c", "half.": "y", "15": "y", "exactly": "g", "1.": "g", "tick,": "c", "second!": "y", "motor,": "o", "jumps": "y",
          "Look": "c", "inside!": "g", "Like": "c", "subscribe": "r", "fancy": "o", "remember...": "c"}
SPOKEN_SYLLABLES = {"32,768": 13, "15": 2, "1": 1, "1.": 1, "what's": 1, "That's": 1, "there's": 1, "Wind-up": 2, "wind-up": 2,
                    "Halve": 1, "electricity,": 5, "electricity": 5}
