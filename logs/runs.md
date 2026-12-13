# Run log

## 2026-12-09 (set up by hand)
- Channel created and configured. Made d01-s1, d01-s2, d02-s1, d02-s2, d03-s1.
- Next: d01-long (Every hidden sensor inside your phone) for Thu 10 Dec 17:30.

## 2026-12-09 (set-up session)
- Repo created and pushed. Uploaded and scheduled the first five Shorts from the Claude browser: d01-s1 CnumD-vqwBo (10 Dec 07:00), d01-s2 cjIHksA71iU (10 Dec 19:30), d02-s1 ArhTYNRdJK0 (11 Dec 07:00), d02-s2 rzuwrHD7qY8 (11 Dec 19:30), d03-s1 K0fx6M0iHzk (12 Dec 07:00).
- Learned: raw.githubusercontent.com is throttled to ~0.1 MB/s from the owner's PC; the GitHub contents API is ~0.5 MB/s, so the uploader uses it first. Shorts now encode at CRF 22 (~15-20 MB instead of ~60 MB, no visible difference).
- Made d01-long (7 hidden sensors inside your phone, 5:46, 77 MB, -14.1 LUFS): new intro, light, compass + air pressure, GPS chapters and outro; reuses the bodies of d2s2, d1s2 and d2s1. On the media branch, waiting for the publish run (due Thu 10 Dec 17:30).
- Scheduled tasks created: "Techsplained daily make" (cloud, 12:38 daily) and "Techsplained daily publish" (owner's PC, 09:35 and 17:35 daily).
- 17:35 publish run: the PC was offline, so the task paused itself (device absent).
- 22:50: uploaded d01-long by hand from the Claude browser: Whjdk7wDq4E, scheduled 10 Dec 17:30. Media branch emptied.
- Channel branding made and published: banner (branding/banner.jpg) and profile picture (branding/profile.png).

## 2026-12-12 (daily make run, cloud)
- Made d03-long "How a microwave really heats your food (+ 3 myths busted)" (5:54, 86 MB, -14.1 LUFS): new intro, chapters on the magnetron, water, hot spots and the spinning plate, and myths, a card for chapter 4 and an outro; chapter 4 reuses the body of d03-s2. Chapter list is in its plan description.
- Made d03-s2 (microwave door screen, 1:06, 19 MB, -14.1 LUFS) and d04-s1 (induction stove, 1:10, 17 MB, -14.2 LUFS).
- Facts checked against FDA, EPA and ARPANSA (radioactive and inside-out myths, metal, leakage limit, superheated water), HyperPhysics and the Univ. of Illinois Physics Van (1 mm door holes vs 12 cm waves, magnetron), OpenLearn (chocolate speed-of-light test), APS News, IEEE Spectrum, Lemelson-MIT and the Linda Hall Library (Percy Spencer, first Radarange), Scientific American and McGill OSS (lightning on planes), PBS NOVA, US DOE and GE Appliances (induction).
- All three are on the media branch (one fresh commit), waiting for upload. d03-long is due today at 17:30 and d03-s2 at 19:30.
- Needs the owner: the "Techsplained daily publish" task has been paused since 10 Dec 09:35 (device absent: the PC was offline), and its last run on 9 Dec stopped at the usage limit. Until it is turned back on with the PC and the Claude desktop app online, nothing will upload these videos.
- No make run was logged on 10 or 11 Dec, so the day-3 videos were still unmade when this run started.
- New shared props in pipeline/kit/props.js: microwave oven (front and x-ray), door screen, magnetron, radar scope, water molecule, light spectrum, chocolate bar, hot-spot map.
- Next to make: d04-s2 (spinning plate), then d05-s1, d05-long, d05-s2.

## 2026-12-12 (publish run, owner's PC, 22:05)
- The publish task was turned back on and its 17:35 run fired late, at 22:04. The PC and the Claude browser were reachable, but Studio redirected to Google's sign-in page ("Sign in to continue to YouTube"): the Claude browser is signed out of Google. Stopped without typing anything and asked the owner to sign in in the Claude browser.
- Nothing uploaded: d03-long (due 12 Dec 17:30), d03-s2 (due 12 Dec 19:30) and d04-s1 (due 13 Dec 07:00) are still pending on the media branch. The next run is 13 Dec 09:35, after d04-s1's slot, so all three will go out as "publish now" then unless the owner signs in and asks for an upload sooner.
- The owner asked to stop using Claude for every upload, so a standalone PC uploader was added (`publish/pc/`: Python + Playwright, hourly from Task Scheduler; tested end to end against mocks of GitHub, Studio and ntfy). The owner turned the PC off for the night; it needs the one-line installer from `publish/pc/README.md` run once on the PC. The Claude publish task stays on until the uploader has done its first upload.
- 23:13: the PC was still on; the owner signed in to Google in the Claude browser and asked to continue. Uploaded from the Claude browser with `__ts.uploadOne`: d03-long pyt8m2TTyro and d03-s2 k-h4QQevIKc published at once (their 17:30 and 19:30 slots had passed), d04-s1 cEX4VTdInjI scheduled for 13 Dec 07:00 (Studio: "will be set to public on December 13, 2026 at 7:00 AM"). The GitHub contents API fetched at about 2 to 3 MB/s and each upload took 20 to 40 seconds. Media branch emptied (fresh orphan commit). The PC uploader is still not installed.
- 23:40: the owner asked for the Guess It in 3 approach, which runs on the PC with the YouTube Data API and no Claude. The PC uploader (`publish/pc/ts_publish.py`) now uploads with `videos.insert`: private + `publishAt` for the slot, or public at once if the slot has passed. It uses Guess It in 3's Google API key and keeps its own record in `content\published.json` on the PC. It is not installed yet: the PC went offline before `F:\CosmosByNumbers\Techsplained` could be created. The Claude publish task stays on until it is installed.

## 2026-12-13 (daily make run, cloud)
- Made d04-s2 "Your microwave plate is secretly fighting hot spots" (1:05, 18 MB, -14.2 LUFS) and d05-s1 "A cheap quartz watch can beat a fancy wind-up one" (1:09, 16 MB, -14.1 LUFS).
- Made d05-long "How tap-to-pay works: cards, phones and watches" (4:28, 60 MB, -14.1 LUFS): new intro, five new chapters (NFC range, power without a battery, the one-time code, phone and watch tokens, tap limits and the PIN) and an outro. Its chapter list is in the plan description. d05-s2 and d06-s2 can reuse the chapter 2 and 3 props.
- Facts checked against: OpenLearn (Open University), Univ. of Arizona Optical Sciences outreach, Wikipedia "Microwave oven" and a 36Kr explainer (standing waves, fixed hot spots, turntable, stirrer blades, chocolate spots 6 cm apart); NIST Time and Frequency FAQ and "A to Z" (32,768 Hz, divide by 32,768, piezoelectric effect), Seiko Museum (tuning-fork crystal, stepping motor ticking once a second, first quartz wristwatch on 25 Dec 1969), COSC (-4 to +6 s a day), IEEE Spectrum (Casio F-91W within 1 s a day); EMVCo, NFC Forum, Visa's contactless paper, Wikipedia "Near-field communication" (13.56 MHz, about 4 cm, inductive coupling, the card answers by modulating the reader's field), Roland and Hoelzl's card-antenna study (4 windings in the upper part of the card), Apple's Apple Pay security overview (device account number, one-time code, unlock first), Lloyds, Santander and Monzo (UK GBP 100 limit, PIN after several taps in a row).
- All three are on the media branch (one fresh commit), waiting for the PC uploader. d04-s2 is due today at 19:30, d05-s1 on 14 Dec at 07:00 and d05-long on 14 Dec at 17:30.
- The Claude publish task has been off since 13 Dec 01:12, so only the PC uploader will put these on YouTube: the PC needs to be on before 19:30 today for d04-s2 to go out on time.
- New shared props in pipeline/kit/props.js: bank card (with x-ray antenna and chip), card machine (front view, screens, coil), reader and card side views with magnetic field loops, phone wallet screen, smartwatch, one-time code ticket.
- No add_repo tool in this session: the repo was already cloned with push access, so the run carried on.
- The plan runs to 8 Jan 2027 (26 more days), so no days were added. Next to make: d05-s2 (bank card without a battery), d06-s1 (Bluetooth), d06-s2 (why a tapped card can't be copied).
