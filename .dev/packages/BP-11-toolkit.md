# BP-11: Toolkit and Value Receipt

## Goal
Saved takeaways for each learner and the time-saved calculation from the learner's own numbers.

## Depends On
- BP-08 Guided Lesson Flow

## Involvement Mode
narrator

## Deliverables
- [ ] `src/app/learn/[course]/[lesson]/takeaway/page.tsx` — takeaway stage
- [ ] `src/app/toolkit/[tool]/page.tsx` — tool detail with prompt, checks and downloads
- [ ] `src/components/ValueReceipt.tsx` — three inputs and hours saved
- [ ] `src/lib/value.ts` — time-saved calculation
- [ ] `src/lib/value.test.ts` — calculation tests
- [ ] `src/app/api/tools/[tool]/download/route.ts` — generates the .docx and PDF

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/learn/[course]/[lesson]/takeaway/page.tsx`: takeaway stage
3. [ ] Create `src/app/toolkit/[tool]/page.tsx`: tool detail with prompt, checks and downloads
4. [ ] Create `src/components/ValueReceipt.tsx`: three inputs and hours saved
5. [ ] Create `src/lib/value.ts`: time-saved calculation
6. [ ] Create `src/lib/value.test.ts`: calculation tests
7. [ ] Create `src/app/api/tools/[tool]/download/route.ts`: generates the .docx and PDF
8. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] Finishing a lesson saves its tool to the learner's toolkit
- [ ] Hours saved equals (before minus after) times frequency, divided by 60, never below zero
- [ ] The prompt can be copied and the tool downloaded as .docx and PDF
- [ ] Totals use only numbers the learner entered

## Out of Scope
- Sharing tools between learners

## Status
- **State:** not_started
- **Progress:** 0/8 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
