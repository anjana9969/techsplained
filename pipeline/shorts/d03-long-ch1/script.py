# Day 3 long video, chapter 1: the magnetron.
# Facts (checked 12 Dec 2026): a magnetron inside the oven produces the microwaves (FDA); hot centre cathode gives off
# electrons, the magnet's field sweeps them around, the charges oscillate around the cavities and radiate (HyperPhysics);
# cavities resonate like blowing across a bottle or flute, a waveguide channels the waves into the cooking compartment
# (ExplainThatStuff); ovens run at 2,450 MHz (HyperPhysics). Magnetrons were used for radar in World War II (Lemelson-MIT).
# "By his own account" Percy Spencer stood near an operating magnetron with a candy bar in his pocket (Linda Hall Library);
# popcorn popped (IEEE Spectrum), an egg exploded (APS News). First Radarange: nearly 6 ft tall, about 750 lb / 340 kg
# (APS News, Lemelson-MIT, IEEE Spectrum).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, "F", "Chapter one: the magnetron.", "Chapter one: the magnetron.", ["one:", "magnetron."]),
    (2, "F", "Hidden inside the case, right next to the cooking box, is the part that makes the waves. It's called a magnetron.",
     "Hidden inside the case, right next to the cooking box, is the part that makes the waves. It's called a magnetron.", ["Hidden", "waves.", "magnetron."]),
    (3, "F", "In the middle, a hot wire gives off tiny particles, called electrons.", "In the middle, a hot wire gives off tiny particles, called electrons.",
     ["hot", "wire", "electrons."]),
    (4, "F", "Strong magnets bend their path, so the electrons whirl around in circles.", "Strong magnets bend their path, so the electrons whirl around in circles.",
     ["magnets", "whirl", "circles."]),
    (5, "F", "As they swoop past little chambers in the metal around them, the chambers ring, like a bottle whistles when you blow across it.",
     "As they swoop past little chambers in the metal around them, the chambers ring, like a bottle whistles when you blow across it.",
     ["chambers", "ring,", "bottle", "whistles"]),
    (6, "F", "But instead of sound, they ring with microwaves: about two point four five billion waves, every second.",
     "But instead of sound, they ring with microwaves: about 2.45 billion waves, every second.", ["microwaves:", "2.45", "billion", "second."]),
    (7, "F", "A metal tunnel, called a waveguide, carries the waves into the cooking box.", "A metal tunnel, called a waveguide, carries the waves into the cooking box.",
     ["tunnel,", "waveguide,", "cooking"]),
    (8, "F", "Magnetrons were first built for radar, during World War Two.", "Magnetrons were first built for radar, during World War 2.", ["radar,", "2."]),
    (9, "F", "By his own account, engineer Percy Spencer was standing near one, when the chocolate bar in his pocket melted.",
     "By his own account, engineer Percy Spencer was standing near one, when the chocolate bar in his pocket melted.", ["Percy", "Spencer", "chocolate", "melted."]),
    (10, "F", "He tried popcorn next, and it popped! An egg? It exploded!", "He tried popcorn next, and it popped! An egg? It exploded!", ["popcorn", "popped!", "egg?", "exploded!"]),
    (11, "F", "The first microwave oven stood about one point eight meters tall, and weighed around three hundred and forty kilos.",
     "The first microwave oven stood about 1.8 metres tall, and weighed around 340 kilos.", ["first", "1.8", "340"]),
    (11, "F", "That's as heavy as five grown-ups!", "That's as heavy as 5 grown-ups!", ["heavy", "5"]),
]
KEYCOL = {"one:": "c", "magnetron.": "y", "Hidden": "c", "waves.": "o", "hot": "o", "wire": "y", "electrons.": "c", "magnets": "p",
          "whirl": "c", "circles.": "y", "chambers": "y", "ring,": "o", "bottle": "c", "whistles": "g", "microwaves:": "o", "2.45": "y",
          "billion": "y", "second.": "c", "tunnel,": "c", "waveguide,": "y", "cooking": "o", "radar,": "g", "2.": "y", "Percy": "c",
          "Spencer": "c", "chocolate": "o", "melted.": "y", "popcorn": "y", "popped!": "g", "egg?": "c", "exploded!": "r", "first": "c",
          "1.8": "y", "340": "o", "heavy": "p", "5": "y"}
SPOKEN_SYLLABLES = {"2.45": 7, "1.8": 4, "340": 6, "5": 1, "2.": 1, "It's": 1, "That's": 1, "microwaves:": 3, "magnetron.": 3, "Magnetrons": 3,
                    "waveguide,": 2, "grown-ups!": 2, "Spencer": 2}
