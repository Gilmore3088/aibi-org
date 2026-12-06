import { expect, test } from "@playwright/test";
import { calls, emailsTo, PAID, signUp, sql, stripeTest, userId } from "./helpers";

const paidLesson = `/learn/${PAID}/first-draft-prompt`;
const enrollments = async (email: string) => sql("select course_slug, stripe_session_id from public.enrollments where user_id = $1", [await userId(email)]);

test.afterEach(async () => { await stripeTest("webhooks?on=1"); });

test("a learner without the course cannot open paid lessons", async ({ page }) => {
  await signUp(page);
  await page.goto(paidLesson);
  await expect(page).toHaveURL(new RegExp(`/courses/${PAID}\\?locked=1`));
  await expect(page.getByText("That lesson is part of this course. Buy the course to open it.")).toBeVisible();
  // The free preview lesson of the same course stays open.
  await page.goto(`/learn/${PAID}/safe-inputs`);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Decide what is safe");
});

test("a test purchase grants the course, sends a receipt, and a replayed webhook changes nothing", async ({ page }) => {
  const email = await signUp(page, { course: PAID, name: "Pat Buyer" });
  await expect(page).toHaveURL(new RegExp(`/welcome\\?course=${PAID}`));
  await page.getByRole("button", { name: "Pay" }).click();

  // The app created a checkout session for this learner and this course, then sent them to the payment page.
  await expect(page.getByRole("heading", { name: "Test checkout" })).toBeVisible();
  const id = await userId(email);
  const created = (await calls("stripe")).filter((c) => c.body.client_reference_id === id);
  expect(created).toHaveLength(1);
  expect(created[0].auth).toBe("sk_test_standin");
  expect(created[0].body).toMatchObject({ mode: "payment", customer_email: email, metadata: { course: PAID, user_id: id }, line_items: { "0": { price: "price_test_foundations", quantity: "1" } } });

  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "AI Foundations for Bankers is yours." })).toBeVisible();
  const rows = await enrollments(email);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({ course_slug: PAID });

  const receipts = await emailsTo(email);
  expect(receipts).toHaveLength(1);
  expect(receipts[0].body.subject).toBe("Receipt for AI Foundations for Bankers");
  expect(String(receipts[0].body.text)).toContain("$199.00");

  // Paid lessons now open.
  await page.goto(paidLesson);
  await expect(page).toHaveURL(new RegExp(`${paidLesson}$`));

  // Stripe sometimes delivers the same message twice.
  const replay = await stripeTest(`replay?user=${id}`);
  expect(replay).toMatchObject({ status: 200, body: { received: true, granted: false } });
  expect(await enrollments(email)).toHaveLength(1);
  expect(await emailsTo(email)).toHaveLength(1);
});

test("access is granted on return even when the webhook is late", async ({ page }) => {
  await stripeTest("webhooks?on=0");
  const email = await signUp(page, { course: PAID });
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "Test checkout" })).toBeVisible();
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "AI Foundations for Bankers is yours." })).toBeVisible();
  expect(await enrollments(email)).toHaveLength(1);
  // When the webhook does arrive it finds the course already granted.
  expect(await stripeTest(`replay?user=${await userId(email)}`)).toMatchObject({ status: 200, body: { granted: false } });
  expect(await emailsTo(email)).toHaveLength(1);
});

test("a webhook with a bad signature is refused and grants nothing", async ({ page, request }) => {
  const email = await signUp(page, { course: PAID });
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "Test checkout" })).toBeVisible();
  const forged = await stripeTest(`replay?user=${await userId(email)}&secret=whsec_wrong`);
  expect(forged.status).toBe(400);
  const unsigned = await request.post("/api/stripe/webhook", { data: { type: "checkout.session.completed", data: { object: { payment_status: "paid", client_reference_id: await userId(email), metadata: { course: PAID } } } } });
  expect(unsigned.status()).toBe(400);
  expect(await enrollments(email)).toHaveLength(0);
});

test("someone else's payment cannot be claimed by guessing the return address", async ({ page, browser }) => {
  await stripeTest("webhooks?on=0");
  const buyer = await signUp(page, { course: PAID, name: "Real Buyer" });
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: "Test checkout" })).toBeVisible();
  await page.getByRole("button", { name: "Pay" }).click();
  await expect(page.getByRole("heading", { name: /is yours/ })).toBeVisible();
  const sessionId = new URL(page.url()).searchParams.get("session_id");

  const other = await (await browser.newContext()).newPage();
  const thief = await signUp(other, { name: "Not Buyer" });
  await other.goto(`/checkout/complete?course=${PAID}&session_id=${sessionId}`);
  await expect(other.getByRole("heading", { name: "We could not confirm your payment yet." })).toBeVisible();
  expect(await enrollments(thief)).toHaveLength(0);
  expect(await enrollments(buyer)).toHaveLength(1);
});

test("a learner who already owns the course is not sent to pay again", async ({ page }) => {
  const email = await signUp(page);
  await sql("insert into public.enrollments (user_id, course_slug) values ($1, $2)", [await userId(email), PAID]);
  const before = (await calls("stripe")).length;
  await page.goto(`/api/checkout?course=${PAID}`);
  await expect(page).toHaveURL(new RegExp(`/learn/${PAID}/safe-inputs$`));
  expect((await calls("stripe")).length).toBe(before);
});
