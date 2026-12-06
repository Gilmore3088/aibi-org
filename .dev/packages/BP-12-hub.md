# BP-12: Learner Hub and Certificate

## Goal
The signed-in home with the next lesson, total time saved, toolkit and courses, plus a certificate on completion.

## Depends On
- BP-07 Stripe Purchasing
- BP-11 Toolkit and Value Receipt

## Involvement Mode
narrator

## Deliverables
- [x] `src/app/hub/page.tsx` — learner hub
- [x] `src/components/ToolCard.tsx` — earned and locked tool cards
- [x] `src/app/certificate/[id]/page.tsx` — certificate page
- [x] `src/lib/certificate.tsx` — PDF certificate
- [x] `src/app/verify/[id]/page.tsx` — public certificate check
- [x] `src/lib/email/certificate.tsx` — certificate email

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/app/hub/page.tsx`: learner hub
3. [x] Create `src/components/ToolCard.tsx`: earned and locked tool cards
4. [x] Create `src/app/certificate/[id]/page.tsx`: certificate page
5. [x] Create `src/lib/certificate.tsx`: PDF certificate
6. [x] Create `src/app/verify/[id]/page.tsx`: public certificate check
7. [x] Create `src/lib/email/certificate.tsx`: certificate email
8. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] The hub shows the correct next lesson and progress
- [x] A certificate is issued only when every lesson is complete
- [x] The verify page confirms a real certificate ID and rejects a false one
- [x] Locked tools show which lesson unlocks them

## Out of Scope
- Manager views
- Leaderboards

## Status
- **State:** review
- **Progress:** 8/8 tasks
- **Branch:** bp-12-hub
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. The hub shows the next lesson, progress, time saved and toolkit from the learner's own data. A certificate is issued by the database only when every lesson is complete, once, with a stable ID, and emailed once. `/verify/[id]` is the public check.
- The learner's page stays at `/certificate/[course]`; the ID appears on it, in the PDF and on the public page. Certificate logic is `src/lib/certificate.ts`; the PDF is `src/lib/files/pdf.ts`; the tool card is in `src/components/Cards.tsx`.
- Tests: `tests/account/certificate.spec.ts` and the certificates block in `tests/db/rls.test.ts`.
- All five migrations are now applied to the real Supabase project and the access rules were confirmed there (D-010).
