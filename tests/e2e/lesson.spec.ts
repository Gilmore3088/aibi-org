import { expect, test } from "@playwright/test";

const LESSON = "/learn/ai-foundations-for-bankers/summarize-and-verify";

test("the watch stage shows the step, both ways, and leads to practice", async ({ page }) => {
  await page.goto(LESSON);
  const steps = page.getByRole("navigation", { name: "Lesson steps" });
  await expect(steps.getByRole("listitem")).toHaveCount(5);
  await expect(steps.locator("[aria-current=step]")).toHaveText("Right way");
  await expect(steps.getByRole("link", { name: /Task/ })).toHaveAttribute("href", LESSON);
  await expect(page.getByText("Wrong way", { exact: true }).last()).toBeVisible();
  await expect(page.getByText("Right way", { exact: true }).last()).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Start practice" }).first().click();
  await expect(page).toHaveURL(`${LESSON}/practice`);
  await expect(page.getByRole("navigation", { name: "Lesson steps" }).locator("[aria-current=step]")).toHaveText("Practice");
});

test("a lesson with no recorded video says so and gives the lesson in words", async ({ page }) => {
  await page.goto(LESSON);
  await expect(page.getByText("Video not recorded yet. The full lesson is written out below.")).toBeVisible();
  const written = page.locator("details").filter({ hasText: "Read this lesson" });
  await expect(written).toHaveAttribute("open", "");
  for (const heading of ["The task", "The wrong way", "The right way", "Your turn"]) await expect(written.getByRole("heading", { name: heading })).toBeVisible();
  await expect(written.getByText(/Using only the attached de-identified package/)).toBeVisible();
});

test("the outline shows progress and marks the current lesson", async ({ page, isMobile }) => {
  test.skip(Boolean(isMobile), "the full outline is shown on wide screens");
  await page.goto(LESSON);
  const outline = page.getByRole("complementary", { name: "Course outline" });
  await expect(outline.getByText("2 of 10 complete")).toBeVisible();
  await expect(outline.locator("[aria-current=page]")).toContainText("Summarize a long loan package");
  await outline.getByRole("link", { name: /Draft a customer or member letter/ }).click();
  await expect(page).toHaveURL(/\/learn\/ai-foundations-for-bankers\/draft-a-letter$/);
});

test("every lesson's three stages load", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/learn/");
  for (const slug of ["safe-inputs", "first-draft-prompt", "check-an-answer", "draft-a-letter", "notes-to-actions", "rewrite-a-procedure", "spreadsheet-safely", "explain-your-use", "workflow-library"]) {
    for (const stage of ["", "/practice", "/takeaway"]) {
      const response = await request.get(`/learn/ai-foundations-for-bankers/${slug}${stage}`);
      expect(response.status(), `${slug}${stage}`).toBe(200);
    }
  }
});
