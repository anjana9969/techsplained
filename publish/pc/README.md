# Techsplained uploader on the PC (YouTube API, no Claude)

`ts_publish.py` puts the videos that the daily make run has finished on YouTube and schedules them. It works the same way as Guess It in 3 (`F:\CosmosByNumbers\GuessItIn3`): it uses the official **YouTube Data API**, with the same Google API key (`client_secret.json`) and a saved channel connection (`secrets/token.json`). There's no browser and no Claude involved, and nothing to sign in to again. Task Scheduler runs it every hour at :10. When nothing is waiting, it reads `content/plan.json` and stops.

Folder on the PC: `F:\CosmosByNumbers\Techsplained` (`%LOCALAPPDATA%\Techsplained` on a PC without `F:\CosmosByNumbers`).

## Setup (once)

In PowerShell:

```
irm https://raw.githubusercontent.com/anjana9969/techsplained/main/publish/pc/install_windows.ps1 | iex
```

The installer:
- creates the folder and its own Python environment (`.venv`) with Google's API libraries;
- copies `client_secret.json` from Guess It in 3;
- adds the **Techsplained - upload** task (hourly, no window);
- opens Google once. Pick the **Techsplained** channel there and allow access. The connection is saved in `secrets\token.json` and refreshes itself, because the Google project is "in production", so it doesn't expire after 7 days.

To connect from the Claude app instead, run `tools\Connect YouTube (Claude browser).bat`. It saves the Google link in `logs\connect-url.txt`, and Claude opens it in the Claude browser and finishes there. Like Guess It in 3's tool, it keeps waiting until the sign-in is done.

## What a run does

1. Reads `content/plan.json` from GitHub. The repo is public, so no sign-in is needed. Items with `status: "made"` and `upload.status: "pending"` are waiting if this PC hasn't uploaded them yet. It takes them oldest slot first.
2. Downloads each video from the `media` branch, checking it against GitHub's checksum. A long video split into `video_parts` is joined back together.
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
| `ts_publish.py` | The uploader |
| `client_secret.json` | Google API key, copied from Guess It in 3 |
| `secrets\token.json` | The Techsplained channel connection; keep it private |
| `content\published.json` | Every upload: item id, video id, link, slot |
| `logs\uploader.log` | What each run did |
| `Upload Now.bat`, `Check.bat`, `Connect YouTube.bat` | Double-click versions of the commands below |

## Commands

```
.venv\Scripts\python.exe ts_publish.py            # upload and schedule what is waiting (the hourly task)
.venv\Scripts\python.exe ts_publish.py check      # YouTube connection, Google key, GitHub, what is waiting
.venv\Scripts\python.exe ts_publish.py connect    # connect the channel again (pick Techsplained)
.venv\Scripts\python.exe ts_publish.py --dry-run  # show what would be uploaded; change nothing
```

## Tests

`python3 publish/pc/test/test_flow.py` runs entirely offline. It checks the real API calls (made with google-api-python-client against canned HTTP responses) and whole runs against a mock GitHub and a fake YouTube. Install the libraries first with `pip install google-api-python-client google-auth-oauthlib google-auth-httplib2`.

## Remove it

```
Unregister-ScheduledTask -TaskName 'Techsplained - upload' -Confirm:$false
```

Then delete the folder.
