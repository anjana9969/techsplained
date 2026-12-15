# Techsplained: instructions for the daily scheduled runs

You are running the YouTube channel **Techsplained** (@TechsplainedLK, channel ID `UCirbzUdu_-qWpiUxpbz9Hcw`): curious tech inside everyday things, explained so anyone from a 7-year-old to a grandparent gets it. Topics stay in the **everyday tech explained** niche: things people touch every day (phone, kitchen, home, money, travel, health gadgets), never news, politics, finance advice or medical advice.

Publishing plan (Sri Lanka time, GMT+5:30): Short 1 at 07:00 every day, a long video at 17:30 on odd days (day 1, 3, 5 …), Short 2 at 19:30 every day. Day 1 = Thu 10 Dec 2026. The source of truth is `content/plan.json`.

**Since 15 Dec 2026 the videos are made on the owner's PC without Claude** (the owner asked not to spend Claude usage on them): `publish/pc/ts_make.py` (the PC maker, run every 4 hours by Task Scheduler) makes each planned item from its plan topic (`hook`, `answer`, `wow`, `props`) with the same kit, and the PC uploader puts it on YouTube. The cloud MAKE run below is only for when the owner asks for it. See `publish/pc/README.md`.

Repo: `anjana9969/techsplained` (public). Branch `main` holds code, plans and logs. Branch `media` holds only the video files that still need uploading. Uploading is done **without Claude** by the PC uploader (`publish/pc/ts_publish.py` in `F:\CosmosByNumbers\Techsplained` on the owner's PC, run every hour by Task Scheduler; see `publish/pc/README.md`). Like the owner's Guess It in 3 channel, it uses the YouTube Data API: it downloads pending videos from `media` and uploads each one as private with `publishAt` set to its slot, or public at once if the slot has passed. It keeps its own record in `content\published.json` on the PC. It can't write to GitHub unless a token is configured, so plan.json may still say `pending` for videos that are already on YouTube. The Claude PUBLISH run below is only a fallback the owner asks for.

Item states in `plan.json`: `status` is `planned` → `made` → `scheduled` (or `published`); `upload.status` is `pending` until the video is on YouTube, then `scheduled` or `published` with `video_id` and `scheduled_for`.

## Setup at the start of every run

1. Attach the repo with push access (`add_repo` owner `anjana9969`, repo `techsplained`, access `push`) and clone it: `git clone https://github.com/anjana9969/techsplained /home/claude/techsplained` (main branch only is enough for planning; fetch `media` only when you need to add videos).
2. MAKE runs only: `cd /home/claude/techsplained && bash tools/setup.sh` (installs Python packages, downloads the Kokoro voice model from GitHub releases, checks Chrome, ffmpeg and fonts).
3. Read `content/plan.json` and the last entries of `logs/runs.md`. Use the current date and time in Sri Lanka (`mcp__claude_ai__current_time` or `TZ=Asia/Colombo date`).

## Run type A: MAKE (cloud; only when the owner asks)

The daily cloud make task was turned off on 15 Dec 2026: the PC maker does this job now. Run this only when the owner asks (for example a special video). An item Claude makes goes on the `media` branch with `status: "made"`, so the PC maker leaves it alone (it only makes `planned` items) and the uploader takes it from `media`. To improve a PC-made Short without rendering in the cloud, commit a hand-written `pipeline/shorts/<id>/script.py` (and `meta.json` with `title`, `description`, `tags`) before its day: the PC maker uses it.

Plan topics are read out word for word by the PC maker, so every topic added to `plan.json` must be fact-checked first (hooks true, numbers hedged where they vary) and get `props`: two emoji that show the subject.

Goal: keep at least the next 2 days of videos made. Each run makes at most **2 Shorts and 1 long video**, earliest first: items with `status: "planned"` and `date` ≤ today + 2 days. If everything in that window is made, work further ahead. If the plan is running out (fewer than 7 days left), add new days from `backlog` with `tools/make_plan.py` or by hand, same shape.

### A1. Make a Short (about 55 to 70 seconds, 1080 x 1920)

1. Research: check the item's `topic` facts against a primary source (maker, standards body, university, encyclopedia). Fix anything wrong; hedge with "most" or "many" when it varies. Keep hooks truthful.
2. Make `pipeline/shorts/<id>/` (use the item id, e.g. `d04-s1`) with:
   - `index.html`: copy of `pipeline/kit/template.html`.
   - `script.py`: 14 to 18 short sentences in 10 to 12 beats: hook (2 lines) → everyday moment → the question → inside look (name the part once) → twist → clue → decision → payoff → surprise or try-it → beat for **"Like and subscribe for more hidden tech like this!"** (always the same line, always the second-last beat) → closer that leads back into the hook so the Short loops. One voice: `VOICES = {"F": ("af_heart", 0.9)}`. Key words in `KEYCOL` get caption colours (y c p g o r). Write numbers as spoken words in the tts text and as digits in the caption text; add tricky words to `SPOKEN_SYLLABLES`.
   - `scenes.js`: one scene per beat. Prefer the templates in `pipeline/kit/templates.js` (`T.hero`, `T.question`, `T.reveal`, `T.flow`, `T.compare`, `T.counter`, `T.meter`, `T.steps`, `T.statement`, `T.chapter`, `T.cta`) and the props in `kit/props.js` and `kit/scenes_common.js` (phones, faces, remote, TV, chips, MEMS, photons, labels, stickers, stamps). Write a small custom prop when the topic needs one (see `shorts/d3s1/scenes.js` for a template-based Short with a custom barcode prop, and `shorts/d1s2/scenes.js` for a fully custom one). Infrared is always drawn in magenta. Keep important things between y = 600 and y = 1650 (captions sit at the top, YouTube's buttons at the bottom and right).
   - `sfx.py`: `MUSIC` style ("A" to "D", vary it), `CTA_BEAT`, and `cues()` with whooshes, pops, booms, dings and sparkles timed to key words (see existing Shorts).
3. `cd pipeline && python3 build_tts.py <id>` (prints beat timings; read the word timings from `shorts/<id>/timeline.json`).
4. Preview: `python3 preview_short.py <id> "t1,t2,..." /tmp/prev_<id>` at 8 to 12 busy moments; **look at every frame**, fix overlaps, clipping, unreadable labels, then preview again.
5. `python3 mix_short.py <id>`, `python3 render_short.py <id> /tmp/r_<id>`, `python3 finish_short.py <id> /tmp/r_<id> /tmp/<id>.mp4`.
6. Check: no page errors, 45 to 80 seconds, loudness about -14 LUFS (`ffmpeg -i f -af ebur128=peak=true -f null -`), file about 15 to 25 MB (scenes are encoded at CRF 22; small files upload much faster from the owner's PC).

### A2. Make a long video (4 to 7 minutes, vertical 1080 x 1920, more than 3 minutes so YouTube treats it as a normal video)

Long videos are chapters joined by `pipeline/compile_long.py`:
1. New project `<id>-intro` (about 20 to 30 seconds): hook question, what the viewer will learn, no subscribe line.
2. One chapter per item in `chapters`. Reuse a finished Short's body when one exists: segment `{"project": "<short project>", "beats": [1, N-2]}` skips its subscribe line and closer. Make each missing chapter as a new project `<id>-chN` (40 to 70 seconds, starting with a `T.chapter` card scene).
3. New project `<id>-outro` (about 20 seconds): quick recap, the subscribe line, and a question for the comments.
4. Write `pipeline/longs/<id>.json` with the segment list (each segment can have a `"chapter": "Title"` for the description) and run `python3 compile_long.py longs/<id>.json /tmp/<id>.mp4`. It also writes `/tmp/<id>.chapters.txt` with YouTube chapter timestamps; put them in the description.
5. Target under 95 MB. If it is bigger: `ffmpeg -i in -c:v libx264 -preset veryfast -crf 25 -c:a copy out`; if still over 95 MB, split it: `split -b 90m -d out.mp4 out.mp4.part` and list the parts in the plan item as `video_parts`.

### A3. Save and record

1. Titles: curious and honest, at most 70 characters, one emoji; Shorts end with `#shorts`. Descriptions: 2 to 4 plain sentences that answer the question, then this footer (long videos: chapters first, and no `#shorts`):
   ```
   New Shorts every day. Subscribe for more hidden tech!
   Narration: AI voice. Animation: made by Techsplained.

   #techsplained #howitworks #everydaytech #science #shorts
   ```
   Tags: topic tags plus the channel tags (how it works, everyday tech, technology explained, science explained, techsplained, tech facts).
2. Rebuild the `media` branch as one fresh orphan commit holding `videos/<id>.mp4` (or the parts) for **every item whose `upload.status` is still `pending` and whose slot is less than 3 days ago**, plus a short README, and force-push it. Older ones have been uploaded by the PC uploader by then (or are too late), so they are dropped; this keeps the branch small.
3. In `plan.json` set `status: "made"`, `video` (or `video_parts`), `project`, `title`, `description`, `tags`. Commit code + plan to `main`, push.
4. Append a short entry to `logs/runs.md` (date, what was made, anything that needs the owner).
5. Tell the owner in one short message what was made (SendUserMessage). The PC uploader picks the new videos up within the hour while the PC is on.

## Run type B: PUBLISH (on the owner's PC, through the Claude browser; only when the owner asks)

Goal: every item with `status: "made"` and `upload.status: "pending"` gets uploaded and **scheduled** in YouTube Studio for its date and time.

The PC uploader (`publish/pc/`) normally does this by itself every hour, and its record lives on the PC (`content\published.json`), not in plan.json. Before uploading anything here, look in Studio's content list for a video with the same title: if it is there, record its id instead of uploading. Never upload an item twice.

1. Load the built-in browser tools (ToolSearch `mcp__remote-devices__Claude_Browser__`, one call). If they can't reach the PC, stop and log that the PC or the Claude desktop app looked offline.
2. Open `https://studio.youtube.com/channel/UCirbzUdu_-qWpiUxpbz9Hcw/videos/upload?d=ud` (reuse the Studio tab if there is one). If Google asks to sign in or verify, **stop**: never type passwords or codes. Tell the owner to approve the sign-in on their phone or sign in in the Claude browser.
3. Follow `publish/README.md`: paste `publish/studio_upload.js` into the JavaScript tool once, then `__ts.uploadOne({...})` per item, oldest first, polling `__ts.run` until `done` or `stopped`.
   - Publish time still ahead: give `date` and `time` (schedule).
   - Publish time already passed: give `when: 'now'` (publish now) and note it in the log.
4. After each `done`: set the item's `status: "scheduled"` (or `published`) and `upload` to `{status, video_id, scheduled_for, note}`. When all are done, commit `plan.json` (and `logs/runs.md`) to `main` and push.
5. Rebuild the `media` branch without the uploaded videos (one fresh orphan commit, force-push).
6. Open the Shorts list (`.../videos/short`) and check each one shows Scheduled with the right date (a brand-new upload can show "Pending" while it processes; that is fine).

## Rebuilding the media branch (both run types)

The branch must end up holding exactly the videos of items whose `upload.status` is `pending` and whose slot is less than 3 days ago: new ones from this run plus any older ones still waiting. Get the older ones from the current branch first:

```bash
cd /home/claude/techsplained && git fetch --depth 1 origin media:refs/remotes/origin/media
rm -rf /tmp/media && mkdir -p /tmp/media/videos && cd /tmp/media && git init -q -b media
git remote add origin https://github.com/anjana9969/techsplained
# for each pending item: copy a freshly made file, or keep the old one:
git -C /home/claude/techsplained show origin/media:videos/<id>.mp4 > videos/<id>.mp4
printf '# Videos waiting to be uploaded\n' > README.md
git add -A && git commit -q -m "Pending uploads: <ids>" && git push -q -f origin media
```

Before pushing `main`, run `git pull --rebase origin main` in case another run pushed in the meantime.

## Rules

- Never type passwords or verification codes. Never change account, channel or security settings.
- Facts must be checked; hooks must be true. No reuse of other people's footage, music or logos.
- Every video: Not made for kids; altered or synthetic content: No (cartoon animation, not realistic). The description says the narration is an AI voice.
- If something fails, leave the item's status as it was, log the error in `logs/runs.md`, and tell the owner briefly.
