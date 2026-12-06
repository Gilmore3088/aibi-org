import { z } from "zod";

/**
 * Typed access to environment variables. Every variable is optional: with none
 * set the app runs in demo mode. Server-only values must never be imported
 * into a client component.
 */
const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  STRIPE_WEBHOOK_SECRET: z.string().min(1).optional(),
  STRIPE_PRICE_FOUNDATIONS: z.string().min(1).optional(),
  // Mux signing key, used to make short-lived tokens for paid lesson video. The private key is base64-encoded.
  MUX_SIGNING_KEY_ID: z.string().min(1).optional(),
  MUX_SIGNING_PRIVATE_KEY: z.string().min(1).optional(),
  AI_GATEWAY_API_KEY: z.string().min(1).optional(),
  COACH_MODEL: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  EMAIL_FROM: z.string().min(1).optional(),
  MAILERLITE_API_KEY: z.string().min(1).optional(),
  MAILERLITE_PLAYBOOK_GROUP_ID: z.string().min(1).optional(),
  // Test-only overrides so automated tests can point these services at a local stand-in.
  RESEND_API_URL: z.string().url().optional(),
  MAILERLITE_API_URL: z.string().url().optional(),
  STRIPE_API_URL: z.string().url().optional(),
  // How many times a day one learner may use the AI coach. Defaults to 60.
  COACH_DAILY_LIMIT: z.coerce.number().int().positive().optional(),
});

export type Env = z.infer<typeof schema>;

/** Empty strings count as unset, so a blank line in .env does not fail validation. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const cleaned = Object.fromEntries(Object.entries(source).filter(([, v]) => v !== undefined && v !== ""));
  return schema.parse(cleaned);
}

export const env = parseEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  STRIPE_PRICE_FOUNDATIONS: process.env.STRIPE_PRICE_FOUNDATIONS,
  MUX_SIGNING_KEY_ID: process.env.MUX_SIGNING_KEY_ID,
  MUX_SIGNING_PRIVATE_KEY: process.env.MUX_SIGNING_PRIVATE_KEY,
  AI_GATEWAY_API_KEY: process.env.AI_GATEWAY_API_KEY,
  COACH_MODEL: process.env.COACH_MODEL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM,
  MAILERLITE_API_KEY: process.env.MAILERLITE_API_KEY,
  MAILERLITE_PLAYBOOK_GROUP_ID: process.env.MAILERLITE_PLAYBOOK_GROUP_ID,
  RESEND_API_URL: process.env.RESEND_API_URL,
  MAILERLITE_API_URL: process.env.MAILERLITE_API_URL,
  STRIPE_API_URL: process.env.STRIPE_API_URL,
  COACH_DAILY_LIMIT: process.env.COACH_DAILY_LIMIT,
});

/** Which services are configured. Anything false runs in demo mode. */
export function features(e: Env = env) {
  return {
    accounts: Boolean(e.NEXT_PUBLIC_SUPABASE_URL && e.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
    payments: Boolean(e.STRIPE_SECRET_KEY && e.STRIPE_WEBHOOK_SECRET && e.STRIPE_PRICE_FOUNDATIONS),
    video: Boolean(e.MUX_SIGNING_KEY_ID && e.MUX_SIGNING_PRIVATE_KEY),
    coach: Boolean(e.AI_GATEWAY_API_KEY),
    email: Boolean(e.RESEND_API_KEY && e.EMAIL_FROM),
    leads: Boolean(e.MAILERLITE_API_KEY && e.MAILERLITE_PLAYBOOK_GROUP_ID),
  };
}

export const isDemo = (e: Env = env) => Object.values(features(e)).some((on) => !on);

/** The site's public address with no trailing slash. */
export const siteUrl = (e: Env = env) => (e.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
