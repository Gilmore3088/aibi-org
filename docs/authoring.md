# Adding and editing content

All content lives in `src/content/`. Adding a lesson, tool, playbook or source never requires a change outside that folder. Every file is checked when the site builds; a mistake stops the build with a message naming the lesson and the problem.

| File | Holds |
|---|---|
| `courses.ts` | Courses and the order of their lessons |
| `lessons.ts` | Each lesson's body: summary, video, wrong way, right way, practice, questions, sources |
| `tools.ts` | The takeaway a learner keeps from each lesson |
| `playbooks.ts` | The free playbooks |
| `register.ts` | Regulatory sources lessons may cite |
| `schema.ts` | The rules every file above must follow. Change only to add a new kind of field. |

## Add a lesson

1. **Write the tool** in `tools.ts`. Give it a `slug`, `kind` (Template, Checklist, Prompt, and so on; the kind picks the cover drawing), `title`, `summary`, and whichever of `prompt`, `checks` and `sections` apply.
2. **Write the lesson body** in `lessons.ts` with the `lesson({...})` helper:
   - `summary`: one sentence on what the learner will be able to do.
   - `duration`: video length, such as `"4:10"`.
   - `wrong`: the request most people type first (`strike`, `rest`) and what goes wrong (`points`).
   - `right`: the improved `prompt`, the phrases to `highlights`, and why it works (`points`).
   - `instruction`, `example`, `model`: the practice task, a weak starting attempt, and an attempt that meets every criterion.
   - `rubric`: one to four criteria, each with `id`, `title`, `hint` and `signals`.
   - `sample`: the fictional document the learner practises on.
   - `questions`: questions the coach can answer, with answers.
   - `sources`: ids from `register.ts`. Leave empty if the lesson makes no regulatory claim.
3. **List the lesson** in `courses.ts` under its course: `slug`, `title`, `minutes`, `module`, `cover`, `tool` (the tool's slug), `body`, and `free: true` if anyone may open it.
4. Run `npm test` and `npm run build`.

After the video is recorded, set `muxPlaybackId` for the lesson (see `docs/recording-guide.md`).

## What the build checks

- Every lesson has a video block, at least one rubric criterion and a takeaway tool that exists.
- Every cited source exists in the register.
- Addresses (`slug`) are lowercase words joined by hyphens and are not repeated.
- The `model` answer passes the lesson's own rubric, and the `example` does not. If the model fails, either the model or the `signals` are wrong.

## Rubric signals

`signals` drive the demo scoring used when no AI key is set. Each inner list is a set of alternatives; an attempt meets the criterion when it contains at least one phrase from every inner list.

```ts
signals: [["de-identified", "deidentified"], ["page"]]
```

This reads: the attempt must mention de-identification (either spelling) and must mention pages. When the AI coach is connected it scores from `title` and `hint`, and `signals` remain as the fallback.

## Rules for content

- Sample documents are fictional. Do not use a real institution, person or account.
- A statement about what a regulator requires or expects must cite a register entry.
- Do not add a register entry until its title, issuer, date and link have been checked on the agency's own website; set `lastReviewed` to that date.
- Placeholders that the owner must fill use square brackets, such as `[PRICE]`.
- No emoji.

## Edit a source

Change the entry in `register.ts`. If guidance is replaced, keep the old entry, change its `status` and `note`, and add the new one, so older lessons still resolve.
