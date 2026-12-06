import { expect, type Page } from "@playwright/test";

const DB = `http://127.0.0.1:${process.env.FAKE_SUPABASE_PORT ?? 54329}`;

/** Runs SQL directly against the test database, for setup and for checking what was saved. */
export async function sql<T = Record<string, unknown>>(statement: string, params: unknown[] = []): Promise<T[]> {
  const response = await fetch(`${DB}/__test/sql`, { method: "POST", body: JSON.stringify({ sql: statement, params }) });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

let counter = 0;
export const uniqueEmail = (name = "learner") => `${name}-${Date.now()}-${counter++}@example.com`;

/** Opens the sign-in link the app asked to have emailed, as the learner would from their inbox. */
export async function openEmailedLink(page: Page, email: string) {
  const response = await fetch(`${DB}/__test/link?email=${encodeURIComponent(email)}`);
  expect(response.ok, "a sign-in link was requested").toBe(true);
  const { token_hash, redirect } = (await response.json()) as { token_hash: string; redirect: string };
  // The email template appends the one-time token to the address the app supplied.
  await page.goto(`${redirect}&token_hash=${token_hash}&type=email`);
}

export async function signUp(page: Page, options: { email?: string; name?: string; course?: string } = {}) {
  const email = options.email ?? uniqueEmail();
  await page.goto(options.course ? `/join?course=${options.course}` : "/join");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Full name").fill(options.name ?? "Ana Example");
  await page.getByLabel("Bank or credit union").fill("First Sample Bank");
  await page.getByRole("button", { name: "Compliance and BSA" }).click();
  await page.getByRole("button", { name: /Create free account|Continue to payment/ }).click();
  await expect(page.getByRole("heading", { name: "Check your email." })).toBeVisible();
  await openEmailedLink(page, email);
  return email;
}

export const userId = async (email: string) => (await sql<{ id: string }>("select id from auth.users where email = $1", [email]))[0].id;

type Call = { service: string; path: string; auth: string; body: Record<string, unknown> };
/** What the app sent to another service (email, mailing list, payments, AI). */
export async function calls(service: string): Promise<Call[]> {
  return (await fetch(`${DB}/__test/calls?service=${service}`)).json();
}
export const emailsTo = async (address: string) => (await calls("resend")).filter((c) => (c.body.to as string[]).includes(address));

export const stripeTest = async (path: string) => (await fetch(`${DB}/__test/stripe/${path}`)).json();
export const PAID = "ai-foundations-for-bankers";
