# Made on the PC by ts_make.py from the plan topic (no Claude).
VOICES = {"F": ("af_heart", 0.9)}

SCRIPT = [
    (1, 'F', 'When you use maps, is your phone talking to satellites in space?', 'When you use maps, is your phone talking to satellites in space?', ['phone', 'talking', 'satellites']),
    (2, 'F', "Let's look closer.", "Let's look closer.", ['closer.']),
    (3, 'F', 'No. GPS satellites only broadcast, and your phone only listens.', 'No. GPS satellites only broadcast, and your phone only listens.', ['satellites', 'broadcast,', 'phone']),
    (4, 'F', "That's why billions of people can use GPS at once, and why it finds you even without mobile data.", "That's why billions of people can use GPS at once, and why it finds you even without mobile data.", ['billions', 'people', 'mobile']),
    (5, 'F', 'And one more thing!', 'And one more thing!', []),
    (5, 'F', 'GPS satellites orbit about twenty thousand kilometres above the ground.', 'GPS satellites orbit about 20,000 km above the ground.', ['satellites', '20,000', 'ground.']),
    (6, 'F', 'Like and subscribe for more hidden tech like this!', 'Like and subscribe for more hidden tech like this!', []),
    (7, 'F', 'So next time someone asks you...', 'So next time someone asks you...', ['time', 'someone', 'asks']),
]
KEYCOL = {'phone': 'y', 'talking': 'c', 'satellites': 'p', 'closer.': 'c', 'broadcast,': 'g', 'billions': 'g', 'people': 'o', 'mobile': 'r', '20,000': 'y', 'ground.': 'c', 'time': 'c', 'someone': 'p', 'asks': 'g'}
SPOKEN_SYLLABLES = {'20,000': 4}
