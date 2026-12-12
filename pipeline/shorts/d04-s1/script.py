# Day 4, Short 1 (7:00 AM): How does an induction stove heat only the pan?
# Facts (checked 12 Dec 2026): a copper coil sits beneath the ceramic surface; current through it creates an
# electromagnetic field; iron in the pan responds 20,000-50,000 times per second; the surface stays cooler while the
# cookware stays hot; if a magnet sticks to the bottom, the pan can be heated on induction (GE Appliances). The magnetic
# field creates small currents in ferromagnetic metals and the pan acts like a heating coil resisting those currents;
# aluminium pans are not heated directly (PBS NOVA). Heat is created within the cookware itself; pans a magnet sticks to
# work; induction can boil water 20-40% faster than tested gas and traditional electric cooktops (US DOE, citing
# Consumer Reports).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "An induction stove can boil water, while the glass right beside the pan stays much cooler.",
     "An induction stove can boil water, while the glass right beside the pan stays much cooler.", ["boil", "glass", "cooler."]),
    (1, "F", "How?", "How?", ["How?"]),
    (2, "F", "Turn it on, and nothing glows. Put a pan on top, and the pan gets hot, fast.",
     "Turn it on, and nothing glows. Put a pan on top, and the pan gets hot, fast.", ["nothing", "pan", "hot,", "fast."]),
    (3, "F", "So what's hiding under the glass?", "So what's hiding under the glass?", ["hiding", "glass?"]),
    (4, "F", "A flat coil of copper wire.", "A flat coil of copper wire.", ["coil", "copper"]),
    (4, "F", "Electricity rushes back and forth through it, tens of thousands of times a second.",
     "Electricity rushes back and forth through it, tens of thousands of times a second.", ["back", "forth", "thousands"]),
    (5, "F", "That makes a magnetic field that keeps flipping.", "That makes a magnetic field that keeps flipping.", ["magnetic", "field", "flipping."]),
    (6, "F", "But a magnetic field isn't heat. So why does the pan get hot?", "But a magnetic field isn't heat. So why does the pan get hot?",
     ["isn't", "heat.", "hot?"]),
    (7, "F", "When an iron pan sits in that field, the flipping field stirs up swirling electric currents, inside the metal.",
     "When an iron pan sits in that field, the flipping field stirs up swirling electric currents, inside the metal.", ["iron", "swirling", "currents,"]),
    (7, "F", "As those currents push through the iron, they heat it up.", "As those currents push through the iron, they heat it up.", ["push", "heat"]),
    (8, "F", "So the pan itself becomes the heater!", "So the pan itself becomes the heater!", ["itself", "heater!"]),
    (8, "F", "The glass only warms up from the hot pan, so it can still be hot after cooking.",
     "The glass only warms up from the hot pan, so it can still be hot after cooking.", ["warms", "still", "hot"]),
    (9, "F", "And because the heat starts right in the pan, very little is wasted. It can even boil water faster than gas!",
     "And because the heat starts right in the pan, very little is wasted. It can even boil water faster than gas!", ["starts", "wasted.", "faster"]),
    (10, "F", "Want to test your pans? If a fridge magnet sticks to the bottom, your pan will work. Plain aluminium pans won't.",
     "Want to test your pans? If a fridge magnet sticks to the bottom, your pan will work. Plain aluminium pans won't.", ["test", "magnet", "sticks", "won't."]),
    (11, "F", "Like and subscribe for more hidden tech like this!", "Like and subscribe for more hidden tech like this!", ["Like", "subscribe"]),
    (12, "F", "So next time you see a pan boiling on cool glass, remember,", "So next time you see a pan boiling on cool glass, remember...",
     ["boiling", "cool", "remember..."]),
]
KEYCOL = {"boil": "o", "glass": "c", "cooler.": "c", "How?": "y", "nothing": "p", "pan": "y", "hot,": "o", "fast.": "g",
          "hiding": "p", "glass?": "c", "coil": "o", "copper": "o", "back": "y", "forth": "y", "thousands": "g", "magnetic": "c",
          "field": "c", "flipping.": "y", "isn't": "r", "heat.": "o", "hot?": "o", "iron": "c", "swirling": "y", "currents,": "o",
          "push": "y", "heat": "r", "itself": "y", "heater!": "o", "warms": "o", "still": "r", "hot": "o", "starts": "y",
          "wasted.": "g", "faster": "g", "test": "c", "magnet": "p", "sticks": "y", "won't.": "r", "Like": "c", "subscribe": "r",
          "boiling": "o", "cool": "c", "remember...": "c"}
SPOKEN_SYLLABLES = {"what's": 1, "aluminium": 5, "won't.": 1, "isn't": 2}
