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
- [ ] `src/app/learn/[course]/[lesson]/layout.tsx` — three-column shell with outline and coach slot
- [ ] `src/app/learn/[course]/[lesson]/page.tsx` — watch stage
- [ ] `src/components/lesson/Outline.tsx` — course outline with progress
- [ ] `src/components/lesson/StepTracker.tsx` — five-step tracker
- [ ] `src/components/lesson/VideoPlayer.tsx` — Mux player with captions and signed playback
- [ ] `src/components/lesson/Compare.tsx` — wrong way and right way panels
- [ ] `src/components/lesson/NextBar.tsx` — next-step bar
- [ ] `src/lib/progress.ts` — reads and writes lesson progress
- [ ] `tests/e2e/lesson.spec.ts` — watch to practice navigation

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/learn/[course]/[lesson]/layout.tsx`: three-column shell with outline and coach slot
3. [ ] Create `src/app/learn/[course]/[lesson]/page.tsx`: watch stage
4. [ ] Create `src/components/lesson/Outline.tsx`: course outline with progress
5. [ ] Create `src/components/lesson/StepTracker.tsx`: five-step tracker
6. [ ] Create `src/components/lesson/VideoPlayer.tsx`: Mux player with captions and signed playback
7. [ ] Create `src/components/lesson/Compare.tsx`: wrong way and right way panels
8. [ ] Create `src/components/lesson/NextBar.tsx`: next-step bar
9. [ ] Create `src/lib/progress.ts`: reads and writes lesson progress
10. [ ] Create `tests/e2e/lesson.spec.ts`: watch to practice navigation
11. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] The step tracker shows the current stage and links to completed stages
- [ ] Paid video plays only for learners who own the course
- [ ] Progress is saved and the learner resumes where they stopped
- [ ] Transcript and captions are available for every video

## Out of Scope
- The practice stage content
- The coach

## Status
- **State:** not_started
- **Progress:** 0/11 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
