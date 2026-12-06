import { expect, test } from "@playwright/test";
import { calls, emailsTo, sql, uniqueEmail } from "./helpers";

test("one email field sends all playbooks, stores the lead and adds it to the list", async ({ page }) => {
  const email = uniqueEmail("lead");
  await page.goto("/#playbooks");
  await page.getByLabel("Work email").fill(email.toUpperCase());
  await page.getByRole("button", { name: "Send me all three" }).click();
  await expect(page.getByText(`Sent to ${email.toUpperCase()}. Check your inbox.`)).toBeVisible();

  const sent = await emailsTo(email);
  expect(sent).toHaveLength(1);
  expect(sent[0].auth).toBe("test-resend-key");
  expect(sent[0].body.subject).toBe("Your three AI playbooks");
  for (const file of ["acceptable-use-policy.pdf", "never-paste.pdf", "lender-prompts.pdf"]) expect(String(sent[0].body.text)).toContain(`/downloads/playbooks/${file}`);

  const rows = await sql("select email, last_sent_at is not null as sent, list_synced_at is not null as listed from public.leads where email = $1", [email]);
  expect(rows).toEqual([{ email, sent: true, listed: true }]);
  const listed = (await calls("mailerlite")).filter((c) => c.body.email === email);
  expect(listed[0].body.groups).toEqual(["test-group"]);

  // Asking again straight away: still one lead, and no second email.
  await page.reload();
  await page.getByLabel("Work email").fill(email);
  await page.getByRole("button", { name: "Send me all three" }).click();
  await expect(page.getByText(/Check your inbox/)).toBeVisible();
  expect(await sql("select count(*)::int as n from public.leads where email = $1", [email])).toEqual([{ n: 1 }]);
  expect(await emailsTo(email)).toHaveLength(1);
});

test("an invalid email shows an error and sends nothing", async ({ page, request }) => {
  const before = (await calls("resend")).length;
  await page.goto("/#playbooks");
  await page.getByLabel("Work email").fill("not-an-email");
  await page.getByRole("button", { name: "Send me all three" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  // The server refuses it too, even if the form check is bypassed.
  const direct = await request.post("/api/playbooks", { data: { email: "not-an-email" } });
  expect(direct.status()).toBe(400);
  expect((await calls("resend")).length).toBe(before);
});

test("automated form-fillers are ignored", async ({ request }) => {
  const email = uniqueEmail("bot");
  const response = await request.post("/api/playbooks", { data: { email, company: "Acme" } });
  expect(response.status()).toBe(200);
  expect(await emailsTo(email)).toHaveLength(0);
  expect(await sql("select 1 from public.leads where email = $1", [email])).toEqual([]);
});
