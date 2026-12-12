# Publishing through the Claude browser on the owner's PC

**Normally not needed:** the PC uploader in `publish/pc/` does this job without Claude. It uses the YouTube Data API, like the owner's Guess It in 3 channel, and Task Scheduler runs it every hour; see `publish/pc/README.md`. The steps below are a fallback for when the owner asks. Before uploading, check Studio for a video with the same title, because the PC uploader keeps its record on the PC.

The videos live on the `media` branch. Studio fetches them straight from GitHub inside the page, so nothing is installed on the PC and no file dialog is used.

Where a file is fetched from (the uploader tries them in this order):
1. The GitHub contents API: `https://api.github.com/repos/anjana9969/techsplained/contents/videos/<id>.mp4?ref=media` with `Accept: application/vnd.github.raw`. About 0.3 to 0.6 MB/s from Sri Lanka. Files up to 100 MB; 60 requests an hour without sign-in, which is plenty.
2. `https://raw.githubusercontent.com/anjana9969/techsplained/media/videos/<id>.mp4`. Works but is throttled to about 0.1 MB/s, so it is only the fallback.

Keep files small: Shorts render at CRF 22 (about 15 to 20 MB). A 60 MB file takes about 3 minutes to fetch.

## Steps (browser JavaScript tool on the YouTube Studio tab)

1. Navigate the tab to `https://studio.youtube.com/channel/UCirbzUdu_-qWpiUxpbz9Hcw/videos/upload?d=ud` and wait 3 seconds. If Google shows a sign-in or verification page, stop (see the rules below).
2. Run the whole text of `publish/studio_upload.js` (read it from the repo and paste it into the JavaScript tool). It answers `uploader ready`. Studio enforces Trusted Types, so loading the script any other way (eval, script tags, policies) does not work and must not be attempted; pasting it is the way.
3. For each pending item, oldest first, start a whole upload in the background:
   ```js
   __ts.uploadOne({
     path: 'videos/d04-s1.mp4',            // or paths: ['videos/d05-long.mp4.part00', 'videos/d05-long.mp4.part01']
     name: 'd04-s1.mp4',
     title: '...', description: '...', tags: ['...'],
     date: '2026-12-13', time: '07:00'     // Sri Lanka time; or when: 'now' if the time has passed
   })
   ```
   Then poll every 30 to 40 seconds (the JavaScript tool times out after 45 seconds, so never wait longer in one call):
   ```js
   const t0 = Date.now(); while (Date.now() - t0 < 38000 && !['done','stopped'].includes(__ts.run.step)) await new Promise(r => setTimeout(r, 1000));
   ({step: __ts.run.step, secs: __ts.run.secs, err: __ts.run.err, schedule: __ts.run.schedule, result: __ts.run.result, fetch: __ts.fetchProgress()})
   ```
   `step` goes open dialog → fetch → inject → details → visibility → uploading → finish → done. A Short takes about 1 minute.
4. On `done`, `result` holds `{id, link, shown}`; `shown` should say "will be set to public on <date> at <time>". Record the id in `content/plan.json`.
5. On `stopped`, read `err`, take a screenshot, finish the step by hand with the browser tools if it is safe (for example pick the date in the calendar), and fix `studio_upload.js` for next time (commit the fix). The uploader never presses Schedule if the date or time did not stick.
6. The next upload can start straight away: `uploadOne` opens a fresh upload dialog itself without reloading the page.

Things learned the hard way:
- Typing the date into the date box is not enough; the uploader picks the day in the calendar, then sets the time (picking a day resets the time to 12:00 AM).
- Studio writes times with a narrow no-break space ("7:00 AM"); compare times with whitespace normalised.
- The schedule time zone is the PC's: "(GMT+0530) Local Time", which is Sri Lanka time.
- The empty-page "Upload videos" button can open a native file dialog that the browser tools cannot see or close. Do not click it; `__ts.openUpload()` opens the upload dialog safely.

## Rules

- Never type passwords or verification codes. If Google asks the owner to sign in or verify, stop and tell the owner (they approve it on their phone or sign in themselves in the Claude browser).
- Never change channel, account or security settings.
- Only upload items from `content/plan.json` whose `status` is `made` and `upload.status` is `pending`.
