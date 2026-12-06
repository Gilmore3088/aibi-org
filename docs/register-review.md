# Reviewing the regulatory source register

The register (`src/content/register.ts`) lists the guidance documents lessons rely on. Lessons may make a statement about regulators or the law only by citing an entry. The register is shown publicly at `/sources`.

## When to review

- **Every 90 days.** `npm run check:register` lists entries whose review is due, and the `/sources` page marks them "Review due".
- **When an agency publishes something relevant.** In particular, the proposed third-party risk management guidance (comment period closed November 16, 2026) is expected to be finalised; when it is, the 2023 guidance entry and the lessons citing it need updating.
- **Before launch.**

## How to review an entry

1. Open the entry's link. It must be the issuing agency's own website, not a law firm or news summary.
2. Confirm the title, issuing agencies and issue date match the page.
3. Check the status: is it still in force, has a proposal been finalised or withdrawn, has it been rescinded or replaced?
4. Set `lastReviewed` to today's date, written like `November 21, 2026`.
5. If anything changed, update the entry and read every lesson that cites it (search `src/content/lessons.ts` for the entry's id). Keep a replaced entry in the register with a note, and add the new one.
6. Run `npm run check:register` and `npm run check:citations`.

A review confirms what the document is and that it is current. It is not a legal reading of what the document requires.

## Adding an entry

Add it only after doing steps 1 to 3 on the agency's site. Give it a short `id`, the exact title, issuer, issue date, status (`in force`, `proposed` or `resource`), link, `lastReviewed`, and a one-line `note` where the status needs explaining.

## The citation rule

`npm run check:citations` reads every lesson and its tool. If the text uses regulatory wording (regulator, examiner, guidance, an agency name, a regulation, "by law" and similar) and the lesson cites no register entry, the check fails. Fix it by citing the entry that supports the statement, or by rewording so the lesson does not claim what a regulator expects. The check cannot judge whether the cited entry really supports the statement; a person must.

Both checks run in CI.
