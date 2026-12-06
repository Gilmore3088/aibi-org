import { env } from "@/lib/env";
import type { Email } from "./templates";

export type SendResult = { sent: true; id: string } | { sent: false; reason: "not-configured" | "failed"; detail?: string };

/** Sends one email through Resend. Does nothing, and says so, when Resend is not configured. */
export async function sendEmail(to: string, email: Email, fetcher: typeof fetch = fetch): Promise<SendResult> {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return { sent: false, reason: "not-configured" };
  try {
    const response = await fetcher(`${env.RESEND_API_URL ?? "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject: email.subject, text: email.text, html: email.html }),
    });
    if (!response.ok) return { sent: false, reason: "failed", detail: `Resend answered ${response.status}` };
    const body = (await response.json()) as { id?: string };
    return { sent: true, id: body.id ?? "" };
  } catch (error) {
    return { sent: false, reason: "failed", detail: error instanceof Error ? error.message : "network error" };
  }
}
