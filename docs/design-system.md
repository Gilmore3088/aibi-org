# Design system

> Updated 2026-11-22 by decision D-014. Where this document and D-014 differ, D-014 wins: radii are 8 to 12px (not 24 to 28px), buttons and fields are squared, covers are `src/components/Cover.tsx` (real lesson and tool content on deep panels; the drawn `Thumb` covers are gone), content-page headlines are 30 to 44px bold and left-aligned, and cards have a hairline border.

The look set by decision D-011: white and light gray surfaces, large tightly tracked headings, pill buttons, large rounded corners, almost no borders, one green accent. Few words; a picture where a picture can do the job.

The app is the reference. The earlier design canvas shows the previous look and is retired.

## Tokens

All tokens are defined in `src/app/globals.css` under `@theme` and used as Tailwind classes (`text-ink`, `bg-surf`). Components must not use raw color values.

| Token | Value | Use |
|---|---|---|
| `ink` | #1d1d1f | Headings, primary text, dark button |
| `body` | #424245 | Longer body text |
| `mute` | #6e6e73 | Secondary text, captions |
| `line` | #e8e8ed | Hairlines between rows |
| `soft` | #d2d2d7 | Input borders |
| `rule` | #c7c7cc | Inactive marks in drawings |
| `surf` | #f5f5f7 | Panels, secondary buttons |
| `acc` / `acc-deep` / `acc-tint` | #0b5d4e / #083f35 / #e6f2ee | The one accent: primary actions, success |
| `rust` / `rust-deep` / `rust-tint` | #a8401c / #8a3214 / #fbece6 | "Wrong way" and proposed-status marks only |
| `field-blue`, `-green`, `-rose`, `-violet`, `-sand`, `-gray` | soft tints | Cover backgrounds |

Type: Inter Variable for everything, IBM Plex Mono for prompts and figures.

Contrast on white: `ink` 16.8:1, `body` 10.0:1, `mute` 5.1:1, `acc` 7.8:1, `rust-deep` 8.2:1. `mute` on `surf` is 4.7:1, `acc` on `acc-tint` 6.8:1, `rust-deep` on `rust-tint` 7.2:1. White on `acc` is 7.8:1. All pass 4.5:1.

## Type scale

| Role | Size | Notes |
|---|---|---|
| Page headline | 36px, 52px from `md` (home 44/72) | weight 600, tracking -0.04em, `text-balance` |
| Section heading | 28px, 32px from `md` | `SectionHead` |
| Sub-heading | 22px | weight 600 |
| Card title | 17px | weight 600 |
| Lead line | 17 to 19px | `text-mute`, one line where possible |
| Small print | 13px | `text-mute` |

## Shape and space

- Radius: 24 to 28px for panels, 18px for covers, 14px for inputs, full pill for buttons and tags.
- Borders: only hairlines between list rows and on inputs. Panels are a `surf` fill with no border.
- Page width: `.wrap` (1120px). Reading columns are 480 to 760px, centered.
- Vertical rhythm: 96px between page sections, 48 to 64px inside a page with a single subject.
- Every control is at least 44px tall.

## Components

All in `src/components/ui/`, imported from `@/components/ui`.

| File | Exports | Use |
|---|---|---|
| `Button.tsx` | `ButtonLink`, `Button`, `ButtonAnchor` | Variants `primary` (green), `dark`, `secondary` (gray). `ButtonAnchor` for downloads and mail links. One primary button per view. |
| `Icon.tsx` | `Icon`, `IconName` | Stroke icons, decorative (`aria-hidden`). |
| `Thumb.tsx` | `Thumb`, `artFor`, `PlayBadge` | Cover: one line drawing on a soft field, no words. `artFor(tool.kind)` picks the drawing. |
| `DocThumb.tsx` | `DocThumb`, `BriefSheet`, `ToolSheet` | A tool drawn as a paper document. |
| `Progress.tsx` | `ProgressBar`, `StepTracker` | Course progress and the five lesson steps. |
| `Text.tsx` | `Eyebrow`, `Tag`, `TickList`, `SectionHead` | Small text patterns. |

Also shared: `TopBar.tsx` (`TopBar`, `MiniHeader`, `Logo`), `Footer.tsx`, `Cards.tsx` (`LessonCard`, `CourseCard`, `ToolCard`), `ValueReceipt.tsx`.

## Page patterns

- **Subject page** (course, tool, certificate, sources, search): centered headline, one lead line, the main action, then one large visual, then supporting sections.
- **Card grid**: cover, title, one line of detail. Four across on desktop, two on tablet, one on phone.
- **Form page** (join, welcome): one centered column, labels above fields, one primary button.
- **Lesson**: outline on the left, stage in the middle, coach on the right; see `components/lesson/`.

## Writing on screen

- A headline, at most one supporting line, then the action.
- No section subtitle unless the section cannot be understood without it.
- Labels are plain words. Sample data is marked as sample.

## Known gaps

- Covers are drawings. Replace with photography or video stills when available (D-011).
- No dark mode (out of scope).
