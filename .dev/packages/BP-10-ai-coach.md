# BP-10: AI Coach

## Goal
A chat panel that scores each attempt against the lesson rubric and answers questions from lesson content and the source register only.

## Depends On
- BP-09 Practice Workspace

## Involvement Mode
pair

## Deliverables
- [ ] `src/app/api/coach/route.ts` — scores an attempt or answers a question
- [ ] `src/lib/coach/gateway.ts` — Vercel AI SDK setup with swappable provider
- [ ] `src/lib/coach/prompts.ts` — scoring and question prompts built from lesson content
- [ ] `src/lib/coach/limits.ts` — per-learner usage limits
- [ ] `src/components/lesson/CoachPanel.tsx` — thread, criteria results, suggestions, composer
- [ ] `src/lib/coach/score.test.ts` — scoring cases for each launch rubric

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/api/coach/route.ts`: scores an attempt or answers a question
3. [ ] Create `src/lib/coach/gateway.ts`: Vercel AI SDK setup with swappable provider
4. [ ] Create `src/lib/coach/prompts.ts`: scoring and question prompts built from lesson content
5. [ ] Create `src/lib/coach/limits.ts`: per-learner usage limits
6. [ ] Create `src/components/lesson/CoachPanel.tsx`: thread, criteria results, suggestions, composer
7. [ ] Create `src/lib/coach/score.test.ts`: scoring cases for each launch rubric
8. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] Each criterion is returned as met or missing with one specific reason
- [ ] A question outside the lesson and register is declined with a pointer to the lesson
- [ ] A learner over the usage limit sees a clear message
- [ ] Changing provider requires an environment variable change only
- [ ] With no API key the panel runs a scripted demo and says so

## Out of Scope
- Compliance advice
- Remembering conversations across lessons

## Status
- **State:** not_started
- **Progress:** 0/8 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
