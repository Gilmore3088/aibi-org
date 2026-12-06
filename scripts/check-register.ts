/**
 * Checks the regulatory source register.  npm run check:register
 * Fails when an entry has no agency link or was never reviewed.
 * Reports entries whose review is due; add --strict to fail on those too.
 */
import { register } from "../src/lib/content";
import { checkRegister } from "../src/lib/register-check";

const { errors, due } = checkRegister(register, new Date());
for (const line of errors) console.error(`ERROR  ${line}`);
for (const line of due) console.warn(`DUE    ${line}`);
if (errors.length === 0 && due.length === 0) console.log(`Register: ${register.length} entries, all linked to agency sites and reviewed within the interval.`);
if (due.length > 0) console.warn("\nReview is due. See docs/register-review.md.");
process.exit(errors.length > 0 || (process.argv.includes("--strict") && due.length > 0) ? 1 : 0);
