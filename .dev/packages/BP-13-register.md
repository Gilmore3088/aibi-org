# BP-13: Regulatory Register

## Goal
Seed entries checked against agency documents, review-date flags, and a rule that blocks uncited regulatory claims.

## Depends On
- BP-03 Content Model

## Involvement Mode
guided

## Deliverables
- [x] `src/content/register.ts` — seed entries with issuer, date, status, link, last reviewed
- [x] `scripts/check-register.ts` — flags entries past their review date
- [x] `scripts/check-citations.ts` — fails when a lesson marks a regulatory claim without a citation
- [x] `docs/register-review.md` — how and when to review entries
- [x] `src/components/Sources.tsx` — sources block for lessons and tools

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/content/register.ts`: seed entries with issuer, date, status, link, last reviewed
3. [x] Create `scripts/check-register.ts`: flags entries past their review date
4. [x] Create `scripts/check-citations.ts`: fails when a lesson marks a regulatory claim without a citation
5. [x] Create `docs/register-review.md`: how and when to review entries
6. [x] Create `src/components/Sources.tsx`: sources block for lessons and tools
7. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] Every seed entry links to the issuing agency's own document
- [x] An entry past its review date is reported by the check
- [x] A lesson with an uncited regulatory claim fails the build
- [x] Each lesson shows its sources with last-reviewed dates

## Out of Scope
- Legal interpretation
- Automatic monitoring of agency sites

## Status
- **State:** review
- **Progress:** 7/7 tasks
- **Branch:** bp-13-register
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. `npm run check:register` fails on an entry with no agency link or no review date and reports entries not reviewed in 90 days; the `/sources` page marks those "Review due". `npm run check:citations` fails when a lesson or its tool uses regulatory wording without citing an entry. Both run in CI. Logic and tests are in `src/lib/register-check.ts`.
- The four seed entries were checked on the agencies' own sites on 2026-11-21 and pass. All fourteen lessons pass the citation check.
- The citation check works on wording. It cannot judge whether the cited document supports the statement; `docs/register-review.md` says a person must.
- Watch item: the proposed third-party risk guidance may be finalised; the 2023 entry and the two lessons citing it would then need updating.
