import type { Course } from "@/content/schema";
import { sendEmail } from "@/lib/email/send";
import { certificateEmail } from "@/lib/email/templates";
import { siteUrl } from "@/lib/env";
import { hasFinished, type Learner } from "@/lib/learner-state";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type Certificate = { id: string; fullName: string; issuedAt: Date | null; sample: boolean };

export const formatDate = (date: Date) => date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/**
 * The learner's certificate for a course, issued on first request once every
 * lesson is complete. The database decides whether it is earned; this function
 * cannot issue one for an unfinished course. Returns null when not earned.
 */
export async function certificateFor(learner: Learner, course: Course): Promise<Certificate | null> {
  if (!hasFinished(learner, course)) return null;
  if (learner.mode === "demo") return { id: "[ID]", fullName: learner.fullName, issuedAt: null, sample: true };
  const db = createAdminClient();
  if (!db || !learner.userId) return null;
  const { data, error } = await db.rpc("issue_certificate", { p_user: learner.userId, p_course: course.slug, p_lessons: course.lessons.map((l) => l.slug), p_name: learner.fullName || learner.email || "" });
  const row = (data as { id: string; full_name: string; issued_at: string; is_new: boolean }[] | null)?.[0];
  if (error || !row) {
    if (error) console.error("could not issue certificate", error.message);
    return null;
  }
  if (row.is_new && learner.email) await sendEmail(learner.email, certificateEmail({ course: course.title, url: `${siteUrl()}/certificate/${course.slug}` }));
  return { id: row.id, fullName: row.full_name, issuedAt: new Date(row.issued_at), sample: false };
}

export type Verified = { fullName: string; courseSlug: string; issuedAt: Date };

/** Looks up a certificate by its ID for the public check. Returns null when there is no such certificate. */
export async function verifyCertificate(id: string): Promise<Verified | null | "unavailable"> {
  const supabase = await createClient();
  if (!supabase) return "unavailable";
  const { data, error } = await supabase.rpc("verify_certificate", { p_id: id.slice(0, 40) });
  if (error) return "unavailable";
  const row = (data as { full_name: string; course_slug: string; issued_at: string }[] | null)?.[0];
  return row ? { fullName: row.full_name, courseSlug: row.course_slug, issuedAt: new Date(row.issued_at) } : null;
}
