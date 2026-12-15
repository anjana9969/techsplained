# Techsplained on the PC: maker + uploader (no Claude)

Like Guess It in 3 (`F:\CosmosByNumbers\GuessItIn3`), Techsplained runs by itself on the owner's PC:

- **`ts_make.py` makes the videos.** Task Scheduler runs it every 4 hours and when the PC starts. It reads `content/plan.json` from GitHub and makes every Short (and the long video on odd days) from yesterday to 2 days ahead that isn't made yet. Kokoro reads the narration, the kit's templates (`pipeline/kit/auto_scenes.js`) animate it in Chrome or Edge, and music, sound effects and captions are added. The finished video goes to `made\`, with its title, description and tags in `content\made.json`. Nothing goes to GitHub, and no Claude is used.
- **`ts_publish.py` uploads them.** It runs every hour at :10. It uploads and schedules what `ts_make.py` made, and anything on the `media` branch, with the official **YouTube Data API**, the same Google API key (`client_secret.json`) as Guess It in 3, and a saved channel connection (`secrets/token.json`). There is no browser and nothing to sign in to again.

Folder on the PC: `F:\CosmosByNumbers\Techsplained` (`%LOCALAPPDATA%\Techsplained` on a PC without `F:\CosmosByNumbers`).

## Setup (once)

In PowerShell:

```
irm https://raw.githubusercontent.com/anjana9969/techsplained/main/publish/pc/install_windows.ps1 | iex
```

The installer (run it again to update an older install; it keeps everything):
- creates the folder and its own Python environment (`.venv`) with Google's API libraries and the maker's libraries (Kokoro voice, Playwright, ffmpeg from `imageio-ffmpeg`);
- adds the **Techsplained - make** task (every 4 hours from 09:40 and 3 minutes after the PC starts, low priority) and starts it once. The first run downloads the voice model (about 350 MB) into `pipeline\models`;
- copies `client_secret.json` from Guess It in 3;
- adds the **Techsplained - upload** task (hourly, no window);
- opens Google once. Pick the **Techsplained** channel there and allow access. The connection is saved in `secrets\token.json` and refreshes itself, because the Google project is "in production", so it doesn't expire after 7 days.

To connect from the Claude app instead, run `tools\Connect YouTube (Claude browser).bat`. It saves the Google link in `logs\connect-url.txt`, and Claude opens it in the Claude browser and finishes there. Like Guess It in 3's tool, it keeps waiting until the sign-in is done.

## What a maker run does (`ts_make.py`)

1. Updates itself and the video kit (`pipeline/kit`, the scripts, the fonts) from GitHub's `main`.
2. Picks the items with `status: "planned"` whose slot is between 18 hours ago and the end of the day after tomorrow (Sri Lanka time) that this PC hasn't made: up to 4 Shorts and 1 long video a run (`make_shorts_per_run`, `make_longs_per_run` in `config.json`). When `plan.json` runs out of days, it adds Shorts from its `backlog` (on the PC only).
3. **A Short.** The narration is the plan topic: the hook, "Let's find out!", the answer, "And one more thing!" with the fun fact, the subscribe line and a closer that loops back to the hook. Shorts are 30 to 45 seconds. Numbers are spoken as words and shown as digits. If the repo has a hand-written `pipeline/shorts/<id>/script.py` (and `meta.json` for the title, description and tags), it uses that instead, and `scenes.js` too if there is one. The pictures are emoji props picked from the topic's `props` and the words in each line: x-ray reveals, counters for numbers, key-word stickers, and the same caption, music and sound style as the other Shorts.
4. **A long video** (odd days, 17:30): a compilation of recent Shorts, newest first, starting with Shorts that are not in a long video yet. No Short goes into more than 2 long videos. It has a title card, at least 3.5 minutes of Shorts without their subscribe lines, an outro and YouTube chapters in the description.
5. Checks each video (no animation errors, 12 to 90 seconds for a Short and over 3 minutes for a long video, about -14 LUFS) and saves it in `made\` and `content\made.json`. If something fails, the item is left for the next run and the error is written to `logs\maker.log` (and sent to the phone when `ntfy_topic` is set).
6. Deletes videos 3 days after they were uploaded.

Facts: a script can't check facts, so the plan's topic text is read out as it is. Topics were checked when the plan was written (and again on 15 Dec 2026 for days 7 to 30); new topics should be checked before they go into the plan.

## What an upload run does

1. Reads `content/plan.json` from GitHub. The repo is public, so no sign-in is needed. Waiting: videos `ts_make.py` made on this PC (`content\made.json`), and items with `status: "made"` and `upload.status: "pending"` (made earlier by Claude, on the `media` branch). Nothing is uploaded twice. It takes them oldest slot first.
2. Videos made on this PC are uploaded from `made\`. Others are downloaded from the `media` branch, checking them against GitHub's checksum. A long video split into `video_parts` is joined back together.
3. Uploads it with `videos.insert`, with these settings: title, description and tags from the plan; category 28 (Science & Technology); not made for kids; `containsSyntheticMedia: false`.
   - **Slot at least 30 minutes away:** `private` with `publishAt` set to the slot (Sri Lanka time, sent in UTC), so YouTube makes it public on time.
   - **Slot passed or less than 30 minutes away:** public at once.
4. Writes the upload to `content\published.json` straight away, so it never uploads an item twice. It then reads the status back from YouTube and flags anything unexpected, for example a video that stays private without a publish time.
5. **With a GitHub token** in `config.json` (`"github_token"`, fine-grained, *Contents: Read and write* on this repo), it also records the video id in `plan.json`, removes uploaded videos from the `media` branch and adds an entry to `logs/runs.md`.
   **Without one**, the PC's own record is `content\published.json`. The cloud make run removes videos from the `media` branch three days after their slot.

If YouTube's daily upload limit is hit, the run stops quietly and a later run carries on. It gets the latest `ts_publish.py` from `main` on every run, so fixes reach the PC without reinstalling. To turn that off, set `"auto_update": false` in `config.json`. Optional phone notifications go through ntfy: put `"ntfy_topic": "<your topic>"` in `config.json`.

## Files in the folder

| File | What it is |
|---|---|
| `ts_make.py` | The maker |
| `ts_publish.py` | The uploader |
| `client_secret.json` | Google API key, copied from Guess It in 3 |
| `secrets\token.json` | The Techsplained channel connection; keep it private |
| `content\made.json` | Every video made on this PC: id, slot, title, description, tags, file |
| `made\` | The finished videos (deleted 3 days after upload) |
| `pipeline\` | The video kit, the voice model and each video's project |
| `content\published.json` | Every upload: item id, video id, link, slot |
| `logs\maker.log`, `logs\uploader.log` | What each run did |
| `Make Videos Now.bat`, `Upload Now.bat`, `Check.bat`, `Connect YouTube.bat` | Double-click versions of the commands below |

## Commands

```
.venv\Scripts\python.exe ts_make.py               # make what the next 2 days need (the 4-hourly task)
.venv\Scripts\python.exe ts_make.py --only d08-s1 # make one item now (add --force to make it again)
.venv\Scripts\python.exe ts_make.py check         # libraries, ffmpeg, browser, voice model, what is next
.venv\Scripts\python.exe ts_publish.py            # upload and schedule what is waiting (the hourly task)
.venv\Scripts\python.exe ts_publish.py check      # YouTube connection, Google key, GitHub, what is waiting
.venv\Scripts\python.exe ts_publish.py connect    # connect the channel again (pick Techsplained)
.venv\Scripts\python.exe ts_publish.py --dry-run  # show what would be uploaded; change nothing
```

## Tests

`python3 publish/pc/test/test_flow.py` runs entirely offline. It checks the real API calls (made with google-api-python-client against canned HTTP responses) and whole runs against a mock GitHub and a fake YouTube. Install the libraries first with `pip install google-api-python-client google-auth-oauthlib google-auth-httplib2`.

To try the maker in a Linux cloud session (from a checkout, with the repo's own kit): `TS_HOME=/tmp/pc python3 publish/pc/ts_make.py --only d08-s1 --source .`

## Remove it

```
Unregister-ScheduledTask -TaskName 'Techsplained - make' -Confirm:$false
Unregister-ScheduledTask -TaskName 'Techsplained - upload' -Confirm:$false
```

Then delete the folder.
