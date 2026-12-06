import { expect, test } from "@playwright/test";
import { openCoach } from "./helpers";

const LESSON = "/learn/ai-foundations-for-bankers/summarize-and-verify";

test("home page loads in demo mode with no environment variables", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI skills for the work bankers do every day");
  await expect(page.getByText("Demo build.")).toBeVisible();
});

test("a visitor can go from search to a lesson", async ({ page }) => {
  await page.goto("/search?q=loan+package");
  await page.getByRole("link", { name: /Summarize a long loan package/ }).first().click();
  await expect(page).toHaveURL(new RegExp(`${LESSON}$`));
});

test("practice fails the example attempt and passes the model answer", async ({ page }) => {
  await page.goto(`${LESSON}/practice`);
  await openCoach(page);
  const send = page.getByRole("button", { name: "Send to coach" });
  await send.click();
  await expect(page.getByText("2 of 3 criteria met")).toBeVisible();
  await page.getByRole("textbox", { name: "Your request", exact: true }).fill("Summarize this.");
  await send.click();
  await page.getByRole("button", { name: "Show a model answer" }).click();
  await send.click();
  await expect(page.getByText("Practice passed: 3 of 3")).toBeVisible();
  await page.getByRole("complementary", { name: "Practice coach" }).getByRole("link", { name: "Go to your takeaway" }).click();
  await expect(page).toHaveURL(/takeaway$/);
});

test("the time-saved calculation uses the learner's numbers", async ({ page }) => {
  await page.goto(`${LESSON}/takeaway`);
  const receipt = page.getByRole("region", { name: "What this saves you" });
  await expect(receipt.getByText("6.0")).toBeVisible();
  await page.getByLabel("Minutes it took just now").fill("30");
  await expect(receipt.getByText("4.0")).toBeVisible();
});

test("downloads and the certificate are served", async ({ request }) => {
  const docx = await request.get("/api/tools/credit-brief/download?format=docx");
  expect(docx.status()).toBe(200);
  expect(docx.headers()["content-disposition"]).toContain("credit-brief.docx");
  const pdf = await request.get("/api/tools/credit-brief/download?format=pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  expect((await request.get("/api/tools/no-such-tool/download")).status()).toBe(404);
  // Tool files are no longer public files anyone can fetch by guessing the address.
  expect((await request.get("/downloads/tools/credit-brief.docx")).status()).toBe(404);
  expect((await request.get("/downloads/playbooks/never-paste.pdf")).status()).toBe(200);
  expect((await request.get("/certificate/your-first-hour-with-ai/pdf")).status()).toBe(200);
  expect((await request.get("/certificate/ai-foundations-for-bankers/pdf")).status()).toBe(403);
});
