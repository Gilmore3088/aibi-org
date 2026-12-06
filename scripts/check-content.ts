/**
 * Confirms every lesson is complete.  npm run check:content
 * Fails when the written lesson is incomplete. Lists what still blocks launch
 * (unrecorded video, missing transcript, placeholder price); add --launch to fail on those too.
 */
import { courses, tools } from "../src/lib/content";
import { checkContent } from "../src/lib/content-check";

const { errors, launch } = checkContent(courses, tools);
for (const line of errors) console.error(`ERROR   ${line}`);
for (const line of launch) console.warn(`LAUNCH  ${line}`);
const count = courses.filter((c) => c.status === "available").reduce((n, c) => n + c.lessons.length, 0);
console.log(errors.length === 0 ? `\nContent: all ${count} lessons are complete in writing.` : `\n${errors.length} problem(s) to fix.`);
if (launch.length > 0) console.log(`${launch.length} item(s) still block launch.`);
process.exit(errors.length > 0 || (process.argv.includes("--launch") && launch.length > 0) ? 1 : 0);
