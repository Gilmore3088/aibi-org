import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "@/lib/env";

/**
 * A thin Stripe client: only the three calls this product needs. It talks to
 * Stripe's HTTP API directly, so there is no SDK version to keep in step.
 */
const api = () => `${env.STRIPE_API_URL ?? "https://api.stripe.com"}/v1`;

/** The Stripe price for each paid course, from environment variables. */
const PRICE_ENV: Record<string, string | undefined> = {
  "ai-foundations-for-bankers": env.STRIPE_PRICE_FOUNDATIONS,
};
export const priceFor = (courseSlug: string) => PRICE_ENV[courseSlug];

export type CheckoutSession = {
  id: string;
  url: string | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  client_reference_id: string | null;
  amount_total: number | null;
  currency: string | null;
  customer_details?: { email: string | null } | null;
  metadata?: Record<string, string> | null;
};

/** Stripe's API takes form fields; nested values use bracket names such as line_items[0][price]. */
export function formEncode(value: Record<string, unknown>, prefix = ""): string {
  const parts: string[] = [];
  for (const [key, v] of Object.entries(value)) {
    const name = prefix ? `${prefix}[${key}]` : key;
    if (v === undefined || v === null) continue;
    if (typeof v === "object") parts.push(formEncode(v as Record<string, unknown>, name));
    else parts.push(`${encodeURIComponent(name)}=${encodeURIComponent(String(v))}`);
  }
  return parts.filter(Boolean).join("&");
}

async function call<T>(method: "GET" | "POST", path: string, body?: Record<string, unknown>, idempotencyKey?: string): Promise<T> {
  if (!env.STRIPE_SECRET_KEY) throw new Error("Stripe is not configured");
  const response = await fetch(`${api()}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: body ? formEncode(body) : undefined,
  });
  const json = (await response.json()) as T & { error?: { message?: string } };
  if (!response.ok) throw new Error(`Stripe: ${json.error?.message ?? response.status}`);
  return json;
}

export function createCheckoutSession(input: { priceId: string; courseSlug: string; userId: string; email: string | null; successUrl: string; cancelUrl: string }) {
  return call<CheckoutSession>("POST", "/checkout/sessions", {
    mode: "payment",
    line_items: { 0: { price: input.priceId, quantity: 1 } },
    client_reference_id: input.userId,
    customer_email: input.email ?? undefined,
    metadata: { course: input.courseSlug, user_id: input.userId },
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    allow_promotion_codes: true,
    // Stripe returns the same session for a repeated request with the same key, so a double click
    // or a repeated page load within the same minute does not open a second checkout.
  }, `checkout-${input.userId}-${input.courseSlug}-${Math.floor(Date.now() / 60_000)}`);
}

export const getCheckoutSession = (id: string) => call<CheckoutSession>("GET", `/checkout/sessions/${encodeURIComponent(id)}`);

export type StripeEvent = { id: string; type: string; data: { object: CheckoutSession } };

/**
 * Checks that a webhook really came from Stripe: the header carries a time and
 * an HMAC-SHA256 of "time.body" made with the shared secret. Old messages are
 * refused so a captured one cannot be replayed later.
 */
export function verifyWebhook(payload: string, header: string | null, secret: string, nowSeconds = Math.floor(Date.now() / 1000), toleranceSeconds = 300): StripeEvent | null {
  if (!header) return null;
  const fields = header.split(",").map((part) => part.trim().split("="));
  const time = Number(fields.find(([k]) => k === "t")?.[1]);
  const signatures = fields.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!Number.isFinite(time) || signatures.length === 0) return null;
  if (Math.abs(nowSeconds - time) > toleranceSeconds) return null;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${time}.${payload}`).digest("hex"));
  const valid = signatures.some((s) => {
    const given = Buffer.from(s ?? "");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
  if (!valid) return null;
  try {
    return JSON.parse(payload) as StripeEvent;
  } catch {
    return null;
  }
}

export function signWebhook(payload: string, secret: string, time = Math.floor(Date.now() / 1000)) {
  return `t=${time},v1=${createHmac("sha256", secret).update(`${time}.${payload}`).digest("hex")}`;
}

/** "$199.00" from Stripe's amount in the smallest currency unit. */
export function formatAmount(amount: number | null, currency: string | null) {
  if (amount === null || !currency) return "";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(amount / 100);
}
