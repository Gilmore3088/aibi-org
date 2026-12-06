# BP-10: AI Coach

## Goal
A chat panel that scores each attempt against the lesson rubric and answers questions from lesson content and the source register only.

## Depends On
- BP-09 Practice Workspace

## Involvement Mode
pair

## Deliverables
- [x] `src/app/api/coach/route.ts` — scores an attempt or answers a question
- [x] `src/lib/coach/gateway.ts` — Vercel AI SDK setup with swappable provider
- [x] `src/lib/coach/prompts.ts` — scoring and question prompts built from lesson content
- [x] `src/lib/coach/limits.ts` — per-learner usage limits
- [x] `src/components/lesson/CoachPanel.tsx` — thread, criteria results, suggestions, composer
- [x] `src/lib/coach/score.test.ts` — scoring cases for each launch rubric

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/api/coach/route.ts`: scores an attempt or answers a question
3. [x] Create `src/lib/coach/gateway.ts`: Vercel AI SDK setup with swappable provider
4. [x] Create `src/lib/coach/prompts.ts`: scoring and question prompts built from lesson content
5. [x] Create `src/lib/coach/limits.ts`: per-learner usage limits
6. [x] Create `src/components/lesson/CoachPanel.tsx`: thread, criteria results, suggestions, composer
7. [x] Create `src/lib/coach/score.test.ts`: scoring cases for each launch rubric
8. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] Each criterion is returned as met or missing with one specific reason
- [x] A question outside the lesson and register is declined with a pointer to the lesson
- [x] A learner over the usage limit sees a clear message
- [x] Changing provider requires an environment variable change only
- [x] With no API key the panel runs a scripted demo and says so

## Out of Scope
- Compliance advice
- Remembering conversations across lessons

## Status
- **State:** review
- **Progress:** 8/8 tasks
- **Branch:** bp-10-ai-coach
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. The coach scores each attempt against the lesson's criteria through the Vercel AI Gateway and answers open questions from the lesson and its cited sources only. With no key it runs the keyword check and says so.
- Files: `src/lib/coach/` (gateway, prompts, score, limits, handle), `src/app/api/coach/route.ts`, `supabase/migrations/0004_coach_usage.sql`. Uses `generateText` with structured output, as the installed AI SDK version documents.
- The AI is used only for signed-in learners under a daily limit (default 60). If the model fails or returns something unusable, the keyword check scores the attempt and the panel says which scorer was used.
- Tested with a stand-in model: verdict handling, fallbacks, out-of-scope questions, access rules, limits. `score.test.ts` also runs every launch rubric through the keyword scorer.
- NOT tested: a real model's judgement. No key is set. `scripts/eval-coach.ts` checks every lesson with the real model and must be run before launch (see `docs/coach-setup.md`). The rubric hints were written for people and may need sharpening once real scoring is seen (already in PARKED).
- A learner can sometimes talk a model into a pass. The prompt guards against it and the eval script tests it, but it cannot be ruled out.
