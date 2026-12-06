# BP-14: Launch Content

## Goal
The free four-lesson course and the ten-lesson paid course, each lesson with video, rubric, sample document and tool.

## Depends On
- BP-10 AI Coach
- BP-11 Toolkit and Value Receipt
- BP-13 Regulatory Register

## Involvement Mode
pair

## Deliverables
- [x] `src/content/courses.ts` — final lesson definitions for both courses
- [x] `src/content/lessons/` — scripts, compare panels and rubrics for 14 lessons
- [x] `public/samples/` — fictional sample documents
- [x] `public/tools/` — downloadable tool files
- [x] `public/playbooks/` — three playbook files
- [x] `docs/recording-guide.md` — how to record and upload each video
- [x] `scripts/check-content.ts` — confirms every lesson is complete
- [x] `src/content/tools.ts` — final tool definitions
- [x] `src/content/playbooks.ts` — final playbook definitions

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/content/courses.ts`: final lesson definitions for both courses
3. [x] Create `src/content/lessons/`: scripts, compare panels and rubrics for 14 lessons
4. [x] Create `public/samples/`: fictional sample documents
5. [x] Create `public/tools/`: downloadable tool files
6. [x] Create `public/playbooks/`: three playbook files
7. [x] Create `docs/recording-guide.md`: how to record and upload each video
8. [x] Create `scripts/check-content.ts`: confirms every lesson is complete
9. [x] Create `src/content/tools.ts`: final tool definitions
10. [x] Create `src/content/playbooks.ts`: final playbook definitions
11. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] All 14 lessons pass the content check
- [ ] Every lesson has a recorded video with captions (BLOCKED: needs the owner to record)
- [x] Every sample document is fictional and contains no real institution or person
- [ ] The owner has reviewed and approved each lesson (BLOCKED: needs the owner)

## Out of Scope
- Role courses
- Translations

## Status
- **State:** in_progress
- **Progress:** 10/11 tasks
- **Branch:** bp-14-launch-content
- **Started:** 2026-11-22
- **Completed:** —

## Notes
- 2026-11-22: Everything that can be done without the owner is done. All 14 lessons pass `npm run check:content`: complete in writing, with wrong way, right way, criteria, sample, questions and tool.
- BLOCKED on the owner: (1) recording the ten distinct lesson videos and entering each playback ID and transcript, and (2) reviewing every lesson. `docs/content-review.md` is the sheet for both. `npm run check:content -- --launch` lists what remains and passes when it is all done.
- Every lesson, tool and playbook is an unreviewed AI draft. Until videos exist each lesson page says "Video not recorded yet" and shows the lesson in words.
- Where things live, against the deliverable list: lesson bodies are in `src/content/lessons.ts` (one file, not a folder); sample documents are part of each lesson and shown in the page viewer (no `public/samples`); tool files are built on request for learners who earned them (no `public/tools`); playbook files are in `public/downloads/playbooks`.
- The sample borrower was renamed to "Sample Bakery Co." because the earlier name was close to a real bakery's.
- The paid course price is still the placeholder [PRICE] (D-007).
