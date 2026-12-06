/** Pages that need a signed-in learner once accounts are connected. */
const PROTECTED = [/^\/hub(\/|$)/, /^\/welcome(\/|$)/, /^\/toolkit(\/|$)/, /^\/certificate(\/|$)/, /^\/learn\/[^/]+\/[^/]+\/(practice|takeaway)(\/|$)/];

export const isProtected = (path: string) => PROTECTED.some((p) => p.test(path));

/** Only allow redirects to pages on this site, so a sign-in link cannot send a learner elsewhere. */
export function safeNext(next: string | null | undefined, fallback = "/hub"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("://")) return fallback;
  return next;
}

export const signInHref = (next: string) => `/sign-in?next=${encodeURIComponent(safeNext(next))}`;
