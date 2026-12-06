/**
 * Reports whether this environment is ready to take real customers.
 *   npx tsx --env-file=.env.local scripts/check-launch.ts      (local)
 *   vercel env pull .env.production.local --environment=production && npx tsx --env-file=.env.production.local scripts/check-launch.ts
 * Exits 1 if anything is missing. It reads settings only; it does not call any service.
 */
import { checkContent } from "../src/lib/content-check";
import { courses, register, tools } from "../src/lib/content";
import { env, features } from "../src/lib/env";
import { checkCitations, checkRegister } from "../src/lib/register-check";

const rows: [boolean, string, string][] = [];
const check = (ok: boolean, what: string, fix: string) => rows.push([ok, what, fix]);
const f = features();

check(Boolean(env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")), "Site address is set and uses https", "Set NEXT_PUBLIC_SITE_URL to the public address");
check(f.accounts, "Accounts: Supabase URL and publishable key", "docs/accounts-setup.md");
check(Boolean(env.SUPABASE_SERVICE_ROLE_KEY), "Accounts: Supabase secret key (saves progress, grants courses)", "docs/accounts-setup.md");
check(f.payments, "Payments: Stripe secret key, webhook secret and price", "docs/payments-setup.md");
check(Boolean(env.STRIPE_SECRET_KEY?.startsWith("sk_live_")), "Payments: Stripe is in live mode", "Replace the test keys with live keys (docs/payments-setup.md, step 5)");
check(f.email, "Email: Resend key and sender", "Set RESEND_API_KEY and EMAIL_FROM");
check(f.leads, "Mailing list: MailerLite key and group", "Set MAILERLITE_API_KEY and MAILERLITE_PLAYBOOK_GROUP_ID");
check(f.coach, "AI coach: gateway key", "docs/coach-setup.md");
check(f.video, "Video: Mux signing key", "docs/recording-guide.md");
check(!env.RESEND_API_URL && !env.MAILERLITE_API_URL && !env.STRIPE_API_URL, "No test-only service addresses are set", "Remove RESEND_API_URL, MAILERLITE_API_URL and STRIPE_API_URL");

const content = checkContent(courses, tools);
check(content.errors.length === 0, "Lessons are complete in writing", "npm run check:content");
check(content.launch.length === 0, `Videos recorded and price set (${content.launch.length} item(s) outstanding)`, "npm run check:content -- --launch");
const reg = checkRegister(register, new Date());
check(reg.errors.length === 0 && reg.due.length === 0, "Regulatory sources reviewed within 90 days", "docs/register-review.md");
check(checkCitations(courses, tools).length === 0, "Every regulatory statement cites a source", "npm run check:citations");

for (const [ok, what, fix] of rows) console.log(`${ok ? "ready  " : "MISSING"}  ${what}${ok ? "" : `\n         -> ${fix}`}`);
const missing = rows.filter(([ok]) => !ok).length;
console.log(missing === 0 ? "\nReady. Work through docs/launch-checklist.md for the checks a script cannot do." : `\n${missing} of ${rows.length} not ready.`);
process.exit(missing === 0 ? 0 : 1);
