"""Build content/plan.json: one entry per video slot, starting Thu 10 Dec 2026 (Sri Lanka time)."""
import datetime as dt, json, sys
sys.path.insert(0, 'tools')
import calendar_data as c

START = dt.date(2026, 12, 10)
TAGS = ["how it works", "everyday tech", "technology explained", "science explained", "techsplained", "tech facts"]
FOOT = "\n\nNew Shorts every day. Subscribe for more hidden tech!\n\n#techsplained #howitworks #everydaytech #science"

def topic(d):
    return {k: d.get(k) for k in ("title", "hook", "answer", "wow", "visual", "category", "check")}

items = []
longs = iter(range(len(c.LONGS)))
long_by_day = {}
for day in range(1, 31):
    date = (START + dt.timedelta(days=day - 1)).isoformat()
    std = c.STANDALONE[day - 1]
    items.append(dict(id=f"d{day:02d}-s1", day=day, date=date, slot="s1", time="07:00", kind="short", topic=topic(std)))
    if day % 2 == 1:
        k = (day - 1) // 2
        lv = c.LONGS[k]
        long_by_day[day] = lv
        items.append(dict(id=f"d{day:02d}-long", day=day, date=date, slot="long", time="17:30", kind="long", topic=topic(lv), chapters=lv["chapters"],
                          spinoffs=[f"d{day:02d}-s2", f"d{day + 1:02d}-s2"]))
        sp = lv["A"]
    else:
        sp = long_by_day[day - 1]["B"]
    items.append(dict(id=f"d{day:02d}-s2", day=day, date=date, slot="s2", time="19:30", kind="short", topic=topic(sp),
                      linked_long=f"d{day if day % 2 == 1 else day - 1:02d}-long"))

made = {
    "d01-s1": ("Day 1 Short 1 - TV remote secret light.mp4", "Your TV remote has a secret light 👀 #shorts",
               "Your TV remote talks to your TV with invisible infrared light. Every button blinks its own secret code, tens of thousands of flickers every second, and a little sensor on the TV decodes it. Try it: point your remote at your phone's front camera and press a button!",
               ["tv remote", "infrared", "how does a tv remote work", "IR LED"]),
    "d01-s2": ("Day 1 Short 2 - Screen goes dark at your ear.mp4", "Why your phone screen goes black at your ear 📞 #shorts",
               "A tiny proximity sensor at the top of your phone shines invisible infrared light. When your ear comes close, the light bounces back into a detector, so the phone switches the touchscreen off and your cheek can't press anything. Try it on your next call: cover the top of your phone with a finger!",
               ["proximity sensor", "phone screen turns off during call", "infrared", "smartphone sensors"]),
    "d02-s1": ("Day 2 Short 1 - Face ID in the dark.mp4", "How Face ID sees you in the dark 🌙 #shorts",
               "iPhones with Face ID have a tiny dot projector that sprays over 30,000 invisible infrared dots across your face. An infrared camera reads how the dots bend around your nose, cheeks and chin, builds a 3D map, and checks it against the one saved when you set it up. That's why it works in the dark, and why a flat photo can't fool it.",
               ["face id", "how face id works", "dot projector", "infrared", "iphone"]),
    "d02-s2": ("Day 2 Short 2 - How your phone knows which way is up.mp4", "How your phone knows which way is up 📱 #shorts",
               "Inside your phone is an accelerometer: a tiny weight hanging on springs thinner than a human hair, between rows of comb-like fingers. When the weight shifts, the gaps change and the chip measures it with electricity. Gravity always pulls the weight down, so your phone knows which way is up, and it counts your steps too!",
               ["accelerometer", "screen rotation", "how does my phone know which way is up", "MEMS", "step counter"]),
    "d03-s1": ("Day 3 Short 1 - What barcode lines mean.mp4", "What the lines on a barcode really mean 🔍 #shorts",
               "A barcode is really a number: the widths of the black bars and white gaps stand for digits. The scanner's red light bounces brightly off the gaps and barely off the bars, a sensor turns that pattern back into the number, and the shop's computer looks up the product and its price. Plot twist: the price isn't in the barcode at all! The first product ever scanned was a pack of chewing gum in 1974.",
               ["barcode", "how barcodes work", "barcode scanner", "UPC", "supermarket"]),
}
for it in items:
    it.update(status="planned", video=None, title=None, description=None, tags=None,
              upload=dict(status="pending", video_id=None, scheduled_for=None, note=None))
    if it["id"] in made:
        f, ti, de, tg = made[it["id"]]
        it.update(status="made", video=f"videos/{it['id']}.mp4", title=ti, description=de + FOOT + " #shorts", tags=tg + TAGS,
                  project=f"pipeline/shorts/{ {'d01-s1':'d1s1','d01-s2':'d1s2','d02-s1':'d2s1','d02-s2':'d2s2','d03-s1':'d3s1'}[it['id']] }")
plan = dict(channel=dict(name="Techsplained", handle="@TechsplainedLK", id="UCirbzUdu_-qWpiUxpbz9Hcw", timezone="Asia/Colombo (GMT+5:30)",
                         media_branch="media", raw_base="https://raw.githubusercontent.com/anjana9969/techsplained/media/"),
            items=items, backlog=[dict(title=t, answer=a, category=cat) for t, a, cat in c.BACKLOG])
json.dump(plan, open('content/plan.json', 'w'), indent=1, ensure_ascii=False)
print(len(items), "items;", sum(1 for i in items if i["status"] == "made"), "made")
