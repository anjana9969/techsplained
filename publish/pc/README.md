# PC uploader (no Claude needed)

`ts_publish.py` uploads the videos that the daily make run has finished and schedules them in YouTube Studio. It runs on the owner's Windows PC from Task Scheduler every hour at :05. When nothing is waiting, it checks `content/plan.json` and stops, without opening a browser.

## Setup (once)

Open PowerShell (no administrator needed) and run:

```
irm https://raw.githubusercontent.com/anjana9969/techsplained/main/publish/pc/install_windows.ps1 | iex
```

The installer:
1. installs Python 3 with winget if it is missing, then Playwright (`pip install playwright`). Playwright uses the Chrome or Edge already on the PC, so nothing else is downloaded;
2. puts `ts_publish.py` and `studio_upload.js` in `%LOCALAPPDATA%\Techsplained`;
3. asks for a **GitHub token**. Create a fine-grained token at https://github.com/settings/personal-access-tokens/new with *Only select repositories* → `anjana9969/techsplained` and *Repository permissions* → *Contents: Read and write*. The uploader uses it to write video ids into `plan.json`, tidy the `media` branch and add to `logs/runs.md`;
4. optionally asks for an **ntfy topic** for phone notifications. Install the free ntfy app, subscribe to a topic name only you know and type the same name here;
5. adds the **Techsplained uploader** task to Task Scheduler. It runs every hour at :05 while you are signed in to Windows, and catches up after the PC was off;
6. adds three desktop shortcuts: **Techsplained sign in**, **Techsplained upload now** and **Techsplained uploader log**;
7. opens the uploader's own browser window, which is separate from your normal Chrome. Sign in to YouTube there with the channel's Google account, then close it. It checks everything and offers to upload what is waiting.

Run the same command again to update the installer settings; your token and topic are kept.

## What a run does

1. Reads `content/plan.json` from GitHub. Items with `status: "made"` and `upload.status: "pending"` are waiting, and it takes them oldest first.
2. Downloads each video from the `media` branch through the GitHub API, falling back to raw.githubusercontent.com. It checks every file against GitHub's checksum. A long video split into `video_parts` is joined back together.
3. Opens YouTube Studio in its own browser profile (`chrome-profile`) with the Sri Lanka time zone. It attaches the file and fills the dialog with `publish/studio_upload.js`, the same in-page helper the Claude run used. That covers title, description, tags, *No, it's not made for kids* and *altered content: No*. It then:
   - **Schedules** the video for its date and time when the slot is at least 30 minutes away. It never presses Schedule unless the date and time shown in Studio match.
   - **Publishes it at once** when the slot has passed or is less than 30 minutes away.
4. After each upload, writes `status` and `upload: {status, video_id, scheduled_for, note}` into `plan.json` straight away. If GitHub is unreachable, it keeps the upload in `state.json` and records it on the next run, so the video is never uploaded twice.
5. Checks the Shorts and Videos lists in Studio, then rebuilds the `media` branch as one fresh orphan commit without the uploaded videos. It also adds an entry to `logs/runs.md` and sends a phone notification.

It gets the latest `ts_publish.py` and `studio_upload.js` from `main` on every run, so fixes pushed to the repo reach the PC without reinstalling. To turn that off, set `"auto_update": false` in `config.json`.

## When something goes wrong

- **YouTube asks to sign in:** the run stops before uploading anything. It notifies you at most every 6 hours, and the next runs keep trying. Double-click **Techsplained sign in** and sign in again. The uploader never types passwords or codes.
- **An upload fails** (for example, Studio changed and the date did not stick): the item stays `pending` and the run saves a screenshot in `logs`. The run log and the notification name any draft video it left in Studio, so you can delete it there. After two failures in a row it stops until the next hour.
- **The GitHub token expired or is wrong:** `python ts_publish.py --check` says so. Delete `config.json` and run the installer again.
- Everything is logged in `%LOCALAPPDATA%\Techsplained\logs\publish.log`. Open it with the **Techsplained uploader log** shortcut.

## Commands

```
python ts_publish.py            # the scheduled run: upload and schedule what is waiting
python ts_publish.py --login    # open the uploader's browser to sign in to YouTube, then check
python ts_publish.py --check    # check the token, the browser and the YouTube sign-in
python ts_publish.py --dry-run  # show what would be uploaded; change nothing
python ts_publish.py --headless # no browser window (only if Studio accepts it)
```

`config.json` keys: `github_token`, `ntfy_topic`, `browser_path` (optional path to chrome.exe or msedge.exe), `headless`, `auto_update`.

## Tests

`python3 publish/pc/test/test_flow.py` runs the whole flow against local mocks of the GitHub API, YouTube Studio and ntfy. The Studio mock is served with a strict CSP and Trusted Types, like the real Studio. Run it after changing `ts_publish.py` or `studio_upload.js`. It needs `pip install playwright` and `playwright install chromium`.

## Remove it

```
Unregister-ScheduledTask -TaskName 'Techsplained uploader' -Confirm:$false
Remove-Item -Recurse "$env:LOCALAPPDATA\Techsplained"
```

Then delete the three desktop shortcuts.
