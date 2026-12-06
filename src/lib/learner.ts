import { redirect } from "next/navigation";
import { signInHref } from "./auth-paths";
import { lessonForTool } from "./content";
import { buildLearner, demoLearner, signedOut, type Learner } from "./learner-state";
import { createClient } from "./supabase/server";

export * from "./learner-state";

/** The current learner: the sample learner in demo mode, otherwise loaded from the database. */
export async function getLearner(): Promise<Learner> {
  const supabase = await createClient();
  if (!supabase) return demoLearner;
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) return signedOut;
  // Row-level security limits every query to this learner's rows.
  const [profile, enrollments, progress, receipts] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    supabase.from("enrollments").select("course_slug"),
    supabase.from("lesson_progress").select("course_slug, lesson_slug, practice_passed_at, completed_at"),
    supabase.from("value_receipts").select("tool_slug, minutes_before, minutes_after, times_per_month"),
  ]);
  const failed = [profile, enrollments, progress, receipts].find((r) => r.error);
  if (failed?.error) throw new Error(`Could not load your account: ${failed.error.message}`);
  return buildLearner({
    userId: user.id,
    email: user.email ?? null,
    fullName: profile.data?.full_name ?? "",
    enrollments: (enrollments.data ?? []).map((e) => e.course_slug),
    progress: progress.data ?? [],
    receipts: receipts.data ?? [],
  });
}

/** For pages that need an account: sends a signed-out visitor to sign-in. */
export async function requireLearner(next: string): Promise<Learner> {
  const learner = await getLearner();
  if (learner.mode === "account" && !learner.userId) redirect(signInHref(next));
  return learner;
}

export function toolSource(slug: string): string {
  const found = lessonForTool(slug);
  return found ? `Lesson ${found.index + 1}` : "";
}
