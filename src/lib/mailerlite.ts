import { env } from "@/lib/env";

export type ListResult = { added: true } | { added: false; reason: "not-configured" | "failed"; detail?: string };

/** Adds a contact to the playbook leads group in MailerLite. Adding the same address twice updates it. */
export async function addToPlaybookList(email: string, fetcher: typeof fetch = fetch): Promise<ListResult> {
  if (!env.MAILERLITE_API_KEY || !env.MAILERLITE_PLAYBOOK_GROUP_ID) return { added: false, reason: "not-configured" };
  try {
    const response = await fetcher(`${env.MAILERLITE_API_URL ?? "https://connect.mailerlite.com"}/api/subscribers`, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.MAILERLITE_API_KEY}`, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, groups: [env.MAILERLITE_PLAYBOOK_GROUP_ID] }),
    });
    return response.ok ? { added: true } : { added: false, reason: "failed", detail: `MailerLite answered ${response.status}` };
  } catch (error) {
    return { added: false, reason: "failed", detail: error instanceof Error ? error.message : "network error" };
  }
}
