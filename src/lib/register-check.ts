import type { Course, RegisterEntry, Tool } from "@/content/schema";

/** How long a review of a register entry stays current. */
export const REVIEW_INTERVAL_DAYS = 90;

/** Websites that count as the issuing agency's own. */
const AGENCY_HOSTS = ["federalreserve.gov", "occ.gov", "occ.treas.gov", "fdic.gov", "ncua.gov", "consumerfinance.gov", "ffiec.gov", "fincen.gov", "treasury.gov", "federalregister.gov", "govinfo.gov"];

export const isAgencyUrl = (url: string | null) => {
  if (!url) return false;
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return url.startsWith("https://") && AGENCY_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
};

/** Days since the entry was last reviewed, or null when it never was or the date cannot be read. */
export function daysSinceReview(entry: Pick<RegisterEntry, "lastReviewed">, today: Date): number | null {
  if (!entry.lastReviewed) return null;
  const reviewed = new Date(`${entry.lastReviewed} UTC`);
  if (Number.isNaN(reviewed.getTime())) return null;
  return Math.floor((today.getTime() - reviewed.getTime()) / 86_400_000);
}

export const reviewIsDue = (entry: Pick<RegisterEntry, "lastReviewed">, today: Date) => {
  const days = daysSinceReview(entry, today);
  return days === null || days > REVIEW_INTERVAL_DAYS;
};

export type RegisterReport = { errors: string[]; due: string[] };

/**
 * errors: an entry that must not ship (no agency link, never reviewed, unreadable date).
 * due: an entry whose last review is older than the interval and should be checked again.
 */
export function checkRegister(entries: RegisterEntry[], today: Date): RegisterReport {
  const errors: string[] = [];
  const due: string[] = [];
  for (const e of entries) {
    if (!isAgencyUrl(e.url)) errors.push(`${e.id}: the link must be an https address on the issuing agency's own website`);
    const days = daysSinceReview(e, today);
    if (days === null) errors.push(`${e.id}: has no readable last-reviewed date (use a date such as "November 21, 2026")`);
    else if (days < 0) errors.push(`${e.id}: last-reviewed date is in the future`);
    else if (days > REVIEW_INTERVAL_DAYS) due.push(`${e.id}: last reviewed ${days} days ago (${e.lastReviewed}); review is due every ${REVIEW_INTERVAL_DAYS} days`);
  }
  return { errors, due };
}

/**
 * Words that signal a statement about regulators or the law. A lesson or its
 * tool that uses any of them must cite at least one register entry.
 */
const REGULATORY = /\b(regulators?|regulatory|regulations?|examiners?|examinations?|supervisory|supervisors? expect|guidance|SR \d+-\d+|OCC|FDIC|NCUA|Federal Reserve|CFPB|FFIEC|FinCEN|statutes?|by law|legally|the law|compliance requires?)\b/gi;

export function regulatoryTerms(text: string): string[] {
  return [...new Set((text.match(REGULATORY) ?? []).map((m) => m.toLowerCase()))];
}

/** One line per lesson that uses regulatory wording without citing a source. */
export function checkCitations(courses: Course[], tools: Tool[]): string[] {
  const problems: string[] = [];
  for (const c of courses) {
    for (const l of c.lessons) {
      const tool = tools.find((t) => t.slug === l.tool);
      // The sources list itself is left out of the scan.
      const text = [l.title, JSON.stringify({ ...l.body, sources: [] }), tool ? JSON.stringify(tool) : ""].join("\n");
      const terms = regulatoryTerms(text);
      if (terms.length > 0 && l.body.sources.length === 0) {
        problems.push(`${c.slug}/${l.slug}: uses regulatory wording (${terms.join(", ")}) but cites no register entry. Add the entry to "sources", or reword.`);
      }
    }
  }
  return problems;
}
