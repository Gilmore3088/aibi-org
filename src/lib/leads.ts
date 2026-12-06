import { z } from "zod";

const address = z.string().trim().toLowerCase().email().max(254);

export type LeadStore = {
  /** Saves the lead if new and returns when the playbooks were last sent to it, if ever. */
  save(email: string): Promise<{ lastSentAt: Date | null }>;
  markSent(email: string): Promise<void>;
  markListed(email: string): Promise<void>;
};

export type LeadDeps = {
  store: LeadStore | null;
  send(email: string): Promise<{ sent: boolean }>;
  addToList(email: string): Promise<{ added: boolean }>;
  now?: () => Date;
};

export type LeadOutcome =
  | { ok: false; error: "invalid-email" }
  | { ok: true; emailed: boolean; stored: boolean; listed: boolean; repeat: boolean };

/** A second request inside this window is acknowledged without sending another email. */
export const RESEND_WINDOW_MS = 10 * 60 * 1000;

/**
 * Handles one playbook request: store the lead, send one email with all the
 * files, add the contact to the mailing list. Each service is optional, and a
 * failure in one does not stop the others.
 */
export async function captureLead(input: unknown, deps: LeadDeps): Promise<LeadOutcome> {
  const parsed = address.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid-email" };
  const email = parsed.data;
  const now = (deps.now ?? (() => new Date()))();

  let stored = false;
  let lastSentAt: Date | null = null;
  if (deps.store) {
    try {
      ({ lastSentAt } = await deps.store.save(email));
      stored = true;
    } catch {
      stored = false;
    }
  }
  const repeat = lastSentAt !== null && now.getTime() - lastSentAt.getTime() < RESEND_WINDOW_MS;

  let emailed = false;
  if (!repeat) {
    emailed = (await deps.send(email)).sent;
    if (emailed && stored) await deps.store?.markSent(email).catch(() => undefined);
  }
  const listed = (await deps.addToList(email)).added;
  if (listed && stored) await deps.store?.markListed(email).catch(() => undefined);
  return { ok: true, emailed: emailed || repeat, stored, listed, repeat };
}
