# BP-03: Content Model

## Goal
Typed file formats for courses, lessons, playbooks, tools and register entries, validated at build time, so content can be written without touching code.

## Depends On
- BP-01 Foundation

## Involvement Mode
guided

## Deliverables
- [x] `src/content/schema.ts` — Zod schemas for every content type
- [x] `src/content/courses.ts` — course and lesson definitions
- [x] `src/content/tools.ts` — takeaway tool definitions
- [x] `src/content/playbooks.ts` — playbook definitions
- [x] `src/content/register.ts` — regulatory source register entries
- [x] `src/lib/content.ts` — loaders and lookups
- [x] `src/content/schema.test.ts` — schema and cross-reference tests
- [x] `docs/authoring.md` — how to add a lesson

## Tasks
1. [x] Set up the branch and confirm dependencies are complete
2. [x] Create `src/content/schema.ts`: Zod schemas for every content type
3. [x] Create `src/content/courses.ts`: course and lesson definitions
4. [x] Create `src/content/tools.ts`: takeaway tool definitions
5. [x] Create `src/content/playbooks.ts`: playbook definitions
6. [x] Create `src/content/register.ts`: regulatory source register entries
7. [x] Create `src/lib/content.ts`: loaders and lookups
8. [x] Create `src/content/schema.test.ts`: schema and cross-reference tests
9. [x] Create `docs/authoring.md`: how to add a lesson
10. [x] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [x] A lesson missing a rubric, a takeaway or a video reference fails the build
- [x] A lesson citing a register entry that does not exist fails the build
- [x] Loaders return typed objects with no `any`
- [x] Adding a lesson requires changes to content files only

## Out of Scope
- An admin interface
- Writing the launch lessons

## Status
- **State:** review
- **Progress:** 10/10 tasks
- **Branch:** bp-03-content-model
- **Started:** 2026-11-22
- **Completed:** 2026-11-22

## Notes
- Finished 2026-11-22. The content files already existed from the demo build; this package made the lesson body required, added address (slug) rules, and added build-time checks that every model answer passes its own rubric and every starting example fails it.
- `src/content/schema.test.ts` covers the missing-rubric, missing-tool, missing-video and unknown-source cases. `docs/authoring.md` explains how to add a lesson.
- Lesson bodies live in `src/content/lessons.ts` (one extra file beyond the deliverable list).
- The video reference is the lesson's video block; `muxPlaybackId` stays empty until videos are recorded and is enforced for launch in BP-14.
