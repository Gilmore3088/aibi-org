# BP-12: Learner Hub and Certificate

## Goal
The signed-in home with the next lesson, total time saved, toolkit and courses, plus a certificate on completion.

## Depends On
- BP-07 Stripe Purchasing
- BP-11 Toolkit and Value Receipt

## Involvement Mode
narrator

## Deliverables
- [ ] `src/app/hub/page.tsx` — learner hub
- [ ] `src/components/ToolCard.tsx` — earned and locked tool cards
- [ ] `src/app/certificate/[id]/page.tsx` — certificate page
- [ ] `src/lib/certificate.tsx` — PDF certificate
- [ ] `src/app/verify/[id]/page.tsx` — public certificate check
- [ ] `src/lib/email/certificate.tsx` — certificate email

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/app/hub/page.tsx`: learner hub
3. [ ] Create `src/components/ToolCard.tsx`: earned and locked tool cards
4. [ ] Create `src/app/certificate/[id]/page.tsx`: certificate page
5. [ ] Create `src/lib/certificate.tsx`: PDF certificate
6. [ ] Create `src/app/verify/[id]/page.tsx`: public certificate check
7. [ ] Create `src/lib/email/certificate.tsx`: certificate email
8. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] The hub shows the correct next lesson and progress
- [ ] A certificate is issued only when every lesson is complete
- [ ] The verify page confirms a real certificate ID and rejects a false one
- [ ] Locked tools show which lesson unlocks them

## Out of Scope
- Manager views
- Leaderboards

## Status
- **State:** not_started
- **Progress:** 0/8 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
