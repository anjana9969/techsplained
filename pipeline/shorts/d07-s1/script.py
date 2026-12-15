# Day 7, Short 1 (7:00 AM): How does a mosquito racket zap?
# Facts (checked 15 Dec 2026): an electric flyswatter is "a battery-powered, handheld bug zapper that resembles a tennis racket"; it
# "generates a voltage of between 500 and 3,000 volts (V) when a button switch is held down"; "a capacitor attached to the
# electrodes discharges during the spark, and this initial discharge usually stuns or kills the fly"; "when the body of a fly
# bridges the gap between the electrodes, a current passes through the fly"; in some swatters an inner mesh "is sandwiched between
# two outer arrays of rods", "designed so that fingers are not able to poke through and bridge the electrodes, while small insects
# can"; most conform to safety standards that limit the stored charge (45 microcoulombs) and the continuous current (under 5 mA)
# (Wikipedia, "Fly-killing device"). Makers' manuals: "Rechargeable battery 3.7V" (Lowe's PN883); "Output Voltage 3000V" (Night
# Cat 8839) and "surface voltage is up to 3000V" (WBM 6405E); "three mesh layers, the two outer layers providing protection"
# (Sharper Image 212731); "an outer protective mesh, an inner high-voltage mesh, and another outer protective mesh" and "press and
# hold the activation button ... to energize the high-voltage mesh" (Night Cat); "Never touch the wire safety mesh grids",
# "Electric current may be retained after the button has been released", "Not a toy" (Sharper Image); "may retain residual
# electric current even after it is turned off", "This is not a toy" (Lowe's). Circuit: an oscillator and step-up transformer,
# then a voltage multiplier of diodes and capacitors, with "a capacitor ... at the output for storing the charge" (Electrical
# Technology); "visible spark and audible zap" (EngineerFix). "Many" rackets, because some designs use rods instead of 3 meshes.
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "A mosquito touches this racket, and zap! A tiny flash!", "A mosquito touches this racket, and ZAP! A tiny flash!",
     ["mosquito", "ZAP!", "flash!"]),
    (1, "F", "So how does a racket make a spark?", "So how does a racket make a spark?", ["racket", "spark?"]),
    (2, "F", "It's bedtime, and a mosquito is buzzing in your ear. Press the button, and swing!",
     "It's bedtime, and a mosquito is buzzing in your ear. Press the button, and swing!", ["bedtime,", "buzzing", "button,", "swing!"]),
    (3, "F", "Why does it zap the moment the bug touches it?", "Why does it zap the moment the bug touches it?", ["zap", "moment", "touches"]),
    (4, "F", "Inside the handle, a small battery gives a few volts.", "Inside the handle, a small battery gives a few volts.",
     ["handle,", "battery", "few", "volts."]),
    (4, "F", "A little circuit boosts that to hundreds, even thousands of volts!",
     "A little circuit boosts that to hundreds, even thousands of volts!", ["circuit", "boosts", "thousands"]),
    (5, "F", "That charge waits in a part called a capacitor, like a tiny tank of electricity.",
     "That charge waits in a part called a capacitor, like a tiny tank of electricity.", ["waits", "capacitor,", "tank"]),
    (6, "F", "Many rackets have three layers of metal mesh, with small gaps between them.",
     "Many rackets have three layers of metal mesh, with small gaps between them.", ["three", "layers", "gaps"]),
    (6, "F", "The middle layer is the live one, but the gaps stop electricity flowing.",
     "The middle layer is the live one, but the gaps stop electricity flowing.", ["middle", "live", "stop"]),
    (7, "F", "Then a mosquito touches the middle and an outer layer at once.",
     "Then a mosquito touches the middle and an outer layer at once.", ["touches", "outer", "once."]),
    (7, "F", "It bridges the gap, and the stored charge rushes through. Zap!",
     "It bridges the gap, and the stored charge rushes through. ZAP!", ["bridges", "rushes", "ZAP!"]),
    (8, "F", "The outer layers keep your fingers away from the middle, but a mosquito can squeeze in.",
     "The outer layers keep your fingers away from the middle, but a mosquito can squeeze in.", ["fingers", "away", "squeeze"]),
    (9, "F", "The voltage is huge, but the stored charge is tiny.", "The voltage is huge, but the stored charge is tiny.",
     ["voltage", "huge,", "tiny."]),
    (10, "F", "Still, never touch the mesh, even just after you let go. It can stay charged. It's not a toy!",
     "Still, never touch the mesh, even just after you let go. It can stay charged. It's not a toy!", ["never", "touch", "charged.", "toy!"]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time you hear that buzzing...", "So next time you hear that buzzing...", ["hear", "buzzing..."]),
]
KEYCOL = {"mosquito": "p", "ZAP!": "y", "flash!": "c", "racket": "c", "spark?": "y", "bedtime,": "p", "buzzing": "o",
          "button,": "r", "swing!": "g", "zap": "y", "moment": "c", "touches": "p", "handle,": "c", "battery": "g", "few": "y",
          "volts.": "y", "circuit": "g", "boosts": "c", "thousands": "y", "waits": "c", "capacitor,": "y", "tank": "o",
          "three": "y", "layers": "c", "gaps": "p", "middle": "y", "live": "r", "stop": "r", "outer": "c", "once.": "y",
          "bridges": "g", "rushes": "y", "fingers": "o", "away": "c", "squeeze": "g", "voltage": "p", "huge,": "r", "tiny.": "g",
          "never": "r", "touch": "r", "charged.": "y", "toy!": "r", "Like": "c", "subscribe": "r", "hear": "c", "buzzing...": "o"}
SPOKEN_SYLLABLES = {"It's": 1, "it's": 1, "ZAP!": 1, "capacitor,": 4, "electricity.": 5, "electricity": 5, "racket": 2,
                    "bedtime,": 2, "buzzing": 2, "buzzing...": 2, "squeeze": 1, "charged.": 1, "rackets": 2}
