import { NextResponse } from "next/server";
import { grantFromSession } from "@/lib/entitlements";
import { env } from "@/lib/env";
import { verifyWebhook } from "@/lib/stripe";

const PAID_EVENTS = new Set(["checkout.session.completed", "checkout.session.async_payment_succeeded"]);

/** Stripe calls this when a payment completes. The signature is checked before anything is trusted. */
export async function POST(request: Request) {
  if (!env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Payments are not configured" }, { status: 503 });
  const payload = await request.text();
  const event = verifyWebhook(payload, request.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET);
  if (!event) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  if (!PAID_EVENTS.has(event.type)) return NextResponse.json({ received: true, ignored: event.type });

  const result = await grantFromSession(event.data.object);
  if (result.ok) return NextResponse.json({ received: true, granted: result.granted });
  // "not paid" arrives for delayed payment methods; the paid event follows later. Anything else is worth a retry.
  if (result.reason === "not paid") return NextResponse.json({ received: true, granted: false });
  console.error("could not grant course", event.id, result.reason);
  return NextResponse.json({ error: "Could not grant access" }, { status: 500 });
}
