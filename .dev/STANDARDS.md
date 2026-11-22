# Coding Standards

## Formatting
- Formatter: Prettier defaults
- Indent: 2 spaces
- Quotes: double in TSX and TS

## Linting
- Linter: ESLint with the Next.js config
- TypeScript strict mode; no `any`

## Structure
- `src/app` for routes, `src/components` for shared components, `src/content` for content files, `src/lib` for logic
- Server-only code (keys, database writes, AI calls) stays in route handlers and `src/lib` modules never imported by client components
- Colors, type sizes and radii come from the tokens in `src/app/globals.css`; no hard-coded hex values in components

## Content
- No emoji, no decorative glyphs, no dark mode
- Sample data is fictional and labelled as such
- A regulatory claim in a lesson must cite a register entry
- Placeholders use square brackets, for example [PRICE]

## Accessibility
- WCAG 2.1 AA; text contrast at least 4.5:1
- Real `button`, `a` and `input` elements with labels; controls at least 44px tall

## Testing
- Unit: Vitest, files named `*.test.ts` beside the code
- End-to-end: Playwright in `tests/e2e`
- A package is not done until its acceptance criteria are covered by a test or a documented manual check

## Git
- One branch per package: `bp-XX-short-name`
- Commit prefix: `[BP-XX]`
