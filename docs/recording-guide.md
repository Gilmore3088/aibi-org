# Recording guide

How to record each lesson video from the scripts in `docs/video-scripts/`.

## Before you record

1. Open the lesson's script. SAY lines are spoken; SHOW lines describe the screen.
2. Open the lesson's practice page in the app and keep the sample document visible. All sample data is fictional.
3. Use an AI tool you are permitted to show on screen. Sign out of anything that displays your name, your employer or real documents.
4. Close email, chat and notifications.

## Rules for what appears on screen

- Fictional data only. No real customer, member, employee or institution names.
- Do not show a real document from your employer, even briefly.
- Do not name or imply endorsement by any regulator or institution.
- If the AI tool produces a wrong figure while recording, keep it. Checking the answer is part of the teaching.

## Recording

- Screen: 1920 by 1080, browser zoom 125 percent so text is readable on a phone.
- Audio: a headset or USB microphone in a quiet room. Record ten seconds of silence first to check for noise.
- Length: the script header gives the target. The video covers steps 1 to 3; practice and takeaway happen in the app.
- Record each of the three sections as a separate take. It is easier to redo one section than the whole lesson.

## After recording

1. Upload to Mux. For a lesson offered as a free preview (its body has `open: true`), give the asset a **public** playback ID. For every other lesson give it a **signed** playback ID. Turn on auto-generated captions for the asset.
1. Copy the playback ID into the lesson's `muxPlaybackId` in `src/content/lessons.ts`.
1. After reviewing the captions, paste the final wording into the lesson's `transcript`, one paragraph per entry. Until then the page shows the lesson script.
1. For signed videos, the site needs a Mux signing key: Mux, Settings, Signing Keys, create one, and set `MUX_SIGNING_KEY_ID` and `MUX_SIGNING_PRIVATE_KEY` (the base64 text Mux shows, on one line).
2. Review the generated captions and correct banking terms.
3. Set the chapter times in the lesson's `video.chapters` to match the final cut.
4. Watch the lesson once in the app on a phone.

## Order to record

Record the four free lessons first. Three of them are shared with the paid course, so those recordings are used twice.
