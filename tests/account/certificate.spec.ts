import { expect, test } from "@playwright/test";
import { emailsTo, signUp, sql, userId } from "./helpers";

const FREE = "your-first-hour-with-ai";
const LESSONS = ["what-is-safe", "first-prompt", "verify-it", "your-toolkit"];
const complete = (id: string, lessons: string[]) =>
  sql("insert into public.lesson_progress (user_id, course_slug, lesson_slug, practice_passed_at, completed_at) select $1, $2, unnest($3::text[]), now(), now()", [id, FREE, lessons]);

test("no certificate until every lesson is complete", async ({ page }) => {
  const email = await signUp(page, { name: "Nearly Done" });
  await complete(await userId(email), LESSONS.slice(0, 3));
  await page.goto(`/certificate/${FREE}`);
  await expect(page.getByRole("heading", { name: "Not earned yet." })).toBeVisible();
  await expect(page.getByText("3 of 4 lessons done")).toBeVisible();
  expect((await page.request.get(`/certificate/${FREE}/pdf`)).status()).toBe(403);
  expect(await sql("select 1 from public.certificates")).not.toContainEqual(expect.objectContaining({ user_id: await userId(email) }));
  expect(await emailsTo(email)).toHaveLength(0);
});

test("a finished course issues one certificate that anyone can verify", async ({ page, browser }) => {
  const email = await signUp(page, { name: "Dana Finisher" });
  const id = await userId(email);
  await complete(id, LESSONS);

  await page.goto("/hub");
  await page.getByRole("link", { name: "Certificate" }).click();
  await expect(page.getByRole("heading", { name: "Course complete." })).toBeVisible();
  await expect(page.getByText("Dana Finisher")).toBeVisible();

  const rows = await sql<{ id: string; full_name: string }>("select id, full_name from public.certificates where user_id = $1", [id]);
  expect(rows).toHaveLength(1);
  expect(rows[0].full_name).toBe("Dana Finisher");
  const certId = rows[0].id;
  expect(certId).toMatch(/^AIBI-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/);
  await expect(page.getByText(`ID ${certId}`)).toBeVisible();

  // The PDF downloads, and viewing again does not issue or email a second one.
  const pdf = await page.request.get(`/certificate/${FREE}/pdf`);
  expect(pdf.status()).toBe(200);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.reload();
  expect(await sql("select id from public.certificates where user_id = $1", [id])).toEqual([{ id: certId }]);
  const mail = await emailsTo(email);
  expect(mail).toHaveLength(1);
  expect(mail[0].body.subject).toBe("Your certificate for Your First Hour with AI at the Bank");

  // Someone with no account checks it.
  const visitor = await (await browser.newContext()).newPage();
  await visitor.goto(`/verify/${certId.toLowerCase()}`);
  await expect(visitor.getByRole("heading", { name: "This certificate is real." })).toBeVisible();
  await expect(visitor.getByText("Dana Finisher")).toBeVisible();
  await expect(visitor.getByRole("main").getByText("Your First Hour with AI at the Bank")).toBeVisible();
  await visitor.goto("/verify/AIBI-0000-0000-0000");
  await expect(visitor.getByRole("heading", { name: "No certificate has this ID." })).toBeVisible();

  // Another learner cannot fetch this learner's certificate file.
  const other = await (await browser.newContext()).newPage();
  await signUp(other, { name: "Someone Else" });
  expect((await other.request.get(`/certificate/${FREE}/pdf`)).status()).toBe(403);
});

test("the hub shows the next lesson, progress, and which lesson unlocks each locked tool", async ({ page }) => {
  const email = await signUp(page, { name: "Hub Checker" });
  await complete(await userId(email), LESSONS.slice(0, 1));
  await sql("insert into public.toolkit (user_id, tool_slug) values ($1, 'starter-classification')", [await userId(email)]);
  await page.goto("/hub");
  const next = page.getByRole("region", { name: "Continue learning" });
  await expect(next).toContainText("Lesson 2 of 4");
  await expect(next).toContainText("Write a prompt that gets a usable first draft");
  await expect(page.getByText("1 of 4 lessons")).toBeVisible();
  // Earned tool is a link; locked tools name the lesson that unlocks them and are not links.
  await expect(page.getByRole("link", { name: /Data classification desk card/ })).toBeVisible();
  const locked = page.getByRole("main").getByText("Unlocks in lesson 2");
  await expect(locked).toBeVisible();
  await expect(page.getByRole("link", { name: /Your first useful prompt/ })).toHaveCount(0);
});
