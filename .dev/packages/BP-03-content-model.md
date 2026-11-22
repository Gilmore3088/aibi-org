# BP-03: Content Model

## Goal
Typed file formats for courses, lessons, playbooks, tools and register entries, validated at build time, so content can be written without touching code.

## Depends On
- BP-01 Foundation

## Involvement Mode
guided

## Deliverables
- [ ] `src/content/schema.ts` — Zod schemas for every content type
- [ ] `src/content/courses.ts` — course and lesson definitions
- [ ] `src/content/tools.ts` — takeaway tool definitions
- [ ] `src/content/playbooks.ts` — playbook definitions
- [ ] `src/content/register.ts` — regulatory source register entries
- [ ] `src/lib/content.ts` — loaders and lookups
- [ ] `src/content/schema.test.ts` — schema and cross-reference tests
- [ ] `docs/authoring.md` — how to add a lesson

## Tasks
1. [ ] Set up the branch and confirm dependencies are complete
2. [ ] Create `src/content/schema.ts`: Zod schemas for every content type
3. [ ] Create `src/content/courses.ts`: course and lesson definitions
4. [ ] Create `src/content/tools.ts`: takeaway tool definitions
5. [ ] Create `src/content/playbooks.ts`: playbook definitions
6. [ ] Create `src/content/register.ts`: regulatory source register entries
7. [ ] Create `src/lib/content.ts`: loaders and lookups
8. [ ] Create `src/content/schema.test.ts`: schema and cross-reference tests
9. [ ] Create `docs/authoring.md`: how to add a lesson
10. [ ] Run tests and confirm every acceptance criterion

## Acceptance Criteria
- [ ] A lesson missing a rubric, a takeaway or a video reference fails the build
- [ ] A lesson citing a register entry that does not exist fails the build
- [ ] Loaders return typed objects with no `any`
- [ ] Adding a lesson requires changes to content files only

## Out of Scope
- An admin interface
- Writing the launch lessons

## Status
- **State:** not_started
- **Progress:** 0/10 tasks
- **Branch:** —
- **Started:** —
- **Completed:** —
