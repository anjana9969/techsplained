# Publishing through the Claude browser on the owner's PC

The videos live on the `media` branch. Studio fetches them straight from GitHub, so nothing is installed on the PC.

Raw URL of a file: `https://raw.githubusercontent.com/anjana9969/techsplained/media/videos/<id>.mp4`
(or one URL per part, in order, when the plan item lists `video_parts`).

Steps for one item (use the browser's JavaScript tool on the Studio tab):

1. Navigate the tab to `https://studio.youtube.com/channel/UCirbzUdu_-qWpiUxpbz9Hcw/videos/upload?d=ud` and wait 3 seconds.
2. Run the whole text of `publish/studio_upload.js`. It answers `uploader ready`.
3. `__ts.startFetch(["<raw url>"], "<id>.mp4")`, then poll `__ts.report()` every few seconds until `status` is `fetched` (or `error`).
4. `__ts.inject()`; wait about 5 seconds for the Details page.
5. `await __ts.fillDetails({title, description, tags})` with the item's values. Check the report: the title is filled and "not made for kids" is ticked.
6. `await __ts.toVisibility()`.
7. Publish time still ahead: `await __ts.schedule("<date>", "<HH:MM>")`. Check the report: the date, the time, and a time zone of GMT+5:30 (Colombo or Kolkata).
   Publish time already passed: `await __ts.publishNow()` instead.
8. `await __ts.finish()` returns the video link and ID. Record them in `content/plan.json`.

If a selector fails, take a screenshot, look at the dialog, finish that step by clicking with the browser tools, and fix `studio_upload.js` for next time (commit the fix).
Never type passwords or codes. If Google asks the owner to sign in or verify, stop and tell the owner.
