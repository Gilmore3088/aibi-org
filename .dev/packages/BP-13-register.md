# BP-13: Regulatory Register

## Goal
Seed entries checked against agency documents, review-date flags, and a rule that blocks uncited regulatory claims.

## Depends On
- BP-03 Content Model

## Involvement Mode
guided

## Deliverables
- [ ] `src/content/register.ts` — seed entries with issuer, date, status, link, last reviewed
- [ ] `scripts/check-register.ts` — flags entries past their review date
- [ ] `scripts/check-citations.ts` — fails when a lesson marks a regulatory claim without a citation
- [ ] `docs/register-review.md` — how and when to review entries
- [ ] `src/components/Sources.tsx` — sources block for lessons and tools

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/content/register.ts`: seed entries with issuer, date, status, link, last reviewed
3. [ ] Create `scripts/check-register.ts`: flags entries past their review date
4. [ ] Create `scripts/check-citations.ts`: fails when a lesson marks a regulatory claim without a citation
5. [ ] Create `docs/register-review.md`: how and when to review entries
6. [ ] Create `src/components/Sources.tsx`: sources block for lessons and tools
7. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] Every seed entry links to the issuing agency's own document
- [ ] An entry past its review date is reported by the check
- [ ] A lesson with an uncited regulatory claim fails the build
- [ ] Each lesson shows its sources with last-reviewed dates

## Out of Scope
- Legal interpretation
- Automatic monitoring of agency sites

## Status
- **State:** not_started
- **Progress:** 0/7 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
