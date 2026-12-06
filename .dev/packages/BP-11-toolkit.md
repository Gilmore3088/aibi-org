# BP-11: Toolkit and Value Receipt

## Goal
Saved takeaways for each learner and the time-saved calculation from the learner's own numbers.

## Depends On
- BP-08 Guided Lesson Flow

## Involvement Mode
narrator

## Deliverables
- [x] `src/app/learn/[course]/[lesson]/takeaway/page.tsx` — takeaway stage
- [x] `src/app/toolkit/[tool]/page.tsx` — tool detail with prompt, checks and downloads
- [x] `src/components/ValueReceipt.tsx` — three inputs and hours saved
- [x] `src/lib/value.ts` — time-saved calculation
- [x] `src/lib/value.test.ts` — calculation tests
- [x] `src/app/api/tools/[tool]/download/route.ts` — generates the .docx and PDF

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/learn/[course]/[lesson]/takeaway/page.tsx`: takeaway stage
3. [x] Create `src/app/toolkit/[tool]/page.tsx`: tool detail with prompt, checks and downloads
4. [x] Create `src/components/ValueReceipt.tsx`: three inputs and hours saved
5. [x] Create `src/lib/value.ts`: time-saved calculation
6. [x] Create `src/lib/value.test.ts`: calculation tests
7. [x] Create `src/app/api/tools/[tool]/download/route.ts`: generates the .docx and PDF
8. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] Finishing a lesson saves its tool to the learner's toolkit
- [x] Hours saved equals (before minus after) times frequency, divided by 60, never below zero
- [x] The prompt can be copied and the tool downloaded as .docx and PDF
- [x] Totals use only numbers the learner entered

## Out of Scope
- Sharing tools between learners

## Status
- **State:** review
- **Progress:** 8/8 tasks
- **Branch:** bp-11-toolkit
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. Tool files are now built on request by `/api/tools/[tool]/download` and only for a learner who has earned the tool; the public copies under `public/downloads/tools` were removed. Playbooks stay public.
- With an account, the time-saved panel starts empty, the learner enters and saves their own three numbers, and only saved numbers for earned tools count in the hub total. In the demo it shows labelled sample numbers.
- Earning a tool happens when practice is passed (BP-09). Tested in `tests/account/toolkit.spec.ts`: locked before, downloadable after, numbers saved, total updated, never negative.
