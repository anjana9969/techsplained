# Techsplained

Code, plans and run log for the YouTube channel **Techsplained** (@TechsplainedLK): everyday tech explained, for every age.

- `AGENT.md`: instructions for Claude runs (only when the owner asks; the PC makes and uploads the daily videos).
- `content/plan.json`: the publishing plan (2 Shorts a day at 7:00 AM and 7:30 PM, a long video at 5:30 PM every other day, Sri Lanka time).
- `pipeline/`: the video maker (Kokoro voice, canvas animation in Chrome, music and sound effects in Python, ffmpeg).
- `publish/pc/`: the PC maker (`ts_make.py`) and uploader (`ts_publish.py`). They make and upload the videos on the owner's PC with no Claude, like Guess It in 3.
- `publish/`: the in-browser uploader used with YouTube Studio (fallback).
- `docs/`: channel playbook, Week 1 scripts, 30-day topic calendar.
- `logs/runs.md`: what each run did.

Videos waiting to be uploaded live on the `media` branch.
