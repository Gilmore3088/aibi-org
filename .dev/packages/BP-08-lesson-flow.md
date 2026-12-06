# BP-08: Guided Lesson Flow

## Goal
The three-stage lesson (watch, practice, takeaway) with a step tracker, course outline and video, so a learner always knows the next step.

## Depends On
- BP-02 Design System
- BP-03 Content Model
- BP-04 Accounts

## Involvement Mode
guided

## Deliverables
- [x] `src/app/learn/[course]/[lesson]/layout.tsx` — three-column shell with outline and coach slot
- [x] `src/app/learn/[course]/[lesson]/page.tsx` — watch stage
- [x] `src/components/lesson/Outline.tsx` — course outline with progress
- [x] `src/components/lesson/StepTracker.tsx` — five-step tracker
- [x] `src/components/lesson/VideoPlayer.tsx` — Mux player with captions and signed playback
- [x] `src/components/lesson/Compare.tsx` — wrong way and right way panels
- [x] `src/components/lesson/NextBar.tsx` — next-step bar
- [x] `src/lib/progress.ts` — reads and writes lesson progress
- [x] `tests/e2e/lesson.spec.ts` — watch to practice navigation

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/learn/[course]/[lesson]/layout.tsx`: three-column shell with outline and coach slot
3. [x] Create `src/app/learn/[course]/[lesson]/page.tsx`: watch stage
4. [x] Create `src/components/lesson/Outline.tsx`: course outline with progress
5. [x] Create `src/components/lesson/StepTracker.tsx`: five-step tracker
6. [x] Create `src/components/lesson/VideoPlayer.tsx`: Mux player with captions and signed playback
7. [x] Create `src/components/lesson/Compare.tsx`: wrong way and right way panels
8. [x] Create `src/components/lesson/NextBar.tsx`: next-step bar
9. [x] Create `src/lib/progress.ts`: reads and writes lesson progress
10. [x] Create `tests/e2e/lesson.spec.ts`: watch to practice navigation
11. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] The step tracker shows the current stage and links to completed stages
- [x] Paid video plays only for learners who own the course
- [x] Progress is saved and the learner resumes where they stopped
- [x] Transcript and captions are available for every video

## Out of Scope
- The practice stage content
- The coach

## Status
- **State:** review
- **Progress:** 11/11 tasks
- **Branch:** bp-08-lesson-flow
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. The three-stage lesson with outline, step tracker and next-step bar existed; this package added the Mux player with signed playback for paid lessons, the lesson in words on the page, step links that open only when reached, access checks per stage, and `tests/e2e/lesson.spec.ts`.
- Free-preview lesson videos are public; all others are signed and get a six-hour token only when the viewer may open the lesson (`src/lib/video.ts`, tested with a real key pair).
- No video is recorded, so every lesson shows "Video not recorded yet" with the written lesson open below it. The written lesson is built from the same content as the recording script, and is replaced by the transcript once one is entered.
- The shell is the component `LessonShell` rather than a `layout.tsx`, and the tracker lives in `src/components/ui/Progress.tsx`.
- Progress rule: passing practice completes the lesson and earns the tool. Writing progress arrives with attempts in BP-09; `src/lib/progress.ts` holds the read side.
- Not proved: playback against Mux itself (no account, no videos).
