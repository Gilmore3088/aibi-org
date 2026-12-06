import { defineConfig, devices } from "@playwright/test";

/**
 * Account-mode tests: the app is built with Supabase settings that point at the
 * stand-in in tests/fake-supabase, so sign-in, saved progress and access rules
 * can be tested without the hosted service.
 */
const APP = 3211;
const DB = 54329;
const env = {
  NEXT_DIST_DIR: ".next-account",
  NEXT_PUBLIC_SITE_URL: `http://localhost:${APP}`,
  NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${DB}`,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "test-publishable-key",
  SUPABASE_SERVICE_ROLE_KEY: "test-service-key",
  FAKE_SUPABASE_PORT: String(DB),
  // Other services point at the same stand-in, which records what the app sent.
  RESEND_API_KEY: "test-resend-key",
  EMAIL_FROM: "AI Banking Institute <learn@example.com>",
  RESEND_API_URL: `http://127.0.0.1:${DB}/resend`,
  STRIPE_SECRET_KEY: "sk_test_standin",
  STRIPE_WEBHOOK_SECRET: "whsec_test",
  STRIPE_PRICE_FOUNDATIONS: "price_test_foundations",
  STRIPE_API_URL: `http://127.0.0.1:${DB}/stripe`,
  MAILERLITE_API_KEY: "test-mailerlite-key",
  MAILERLITE_PLAYBOOK_GROUP_ID: "test-group",
  MAILERLITE_API_URL: `http://127.0.0.1:${DB}/mailerlite`,
};
Object.assign(process.env, env);

export default defineConfig({
  testDir: "tests/account",
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: `http://localhost:${APP}`, trace: "retain-on-failure", ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL },
  webServer: [
    { command: "npx tsx tests/fake-supabase/server.ts", url: `http://127.0.0.1:${DB}/__test/health`, reuseExistingServer: false, timeout: 60_000, env },
    { command: `npx next build && npx next start --port ${APP}`, url: `http://localhost:${APP}`, reuseExistingServer: false, timeout: 240_000, env },
  ],
});
