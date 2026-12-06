/**
 * Fails when a lesson or its tool uses regulatory wording without citing a register entry.
 *   npm run check:citations
 */
import { courses, tools } from "../src/lib/content";
import { checkCitations } from "../src/lib/register-check";

const problems = checkCitations(courses, tools);
for (const line of problems) console.error(`ERROR  ${line}`);
if (problems.length === 0) console.log("Citations: every lesson that uses regulatory wording cites a register entry.");
process.exit(problems.length > 0 ? 1 : 0);
