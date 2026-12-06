import { getCourse, lessonHref } from "@/lib/content";
import { sendEmail } from "@/lib/email/send";
import { receiptEmail } from "@/lib/email/templates";
import { siteUrl } from "@/lib/env";
import { isFree, type Learner } from "@/lib/learner-state";
import { formatAmount, type CheckoutSession } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

/** Whether a learner may open every lesson of a course. */
export const ownsCourse = (learner: Learner, courseSlug: string) => learner.owned.includes(courseSlug);

export type GrantResult = { ok: true; granted: boolean } | { ok: false; reason: string };

/**
 * Gives a learner a paid course after Stripe reports the payment. Safe to call
 * more than once for the same payment: the second call changes nothing and
 * sends no second receipt.
 */
export async function grantFromSession(session: CheckoutSession): Promise<GrantResult> {
  if (session.payment_status !== "paid") return { ok: false, reason: "not paid" };
  const userId = session.client_reference_id;
  const course = getCourse(session.metadata?.course ?? "");
  if (!userId || !course || isFree(course)) return { ok: false, reason: "session does not name a learner and a paid course" };
  const db = createAdminClient();
  if (!db) return { ok: false, reason: "database not configured" };

  // The primary key (learner, course) makes a repeat a no-op; select() returns a row only when one was inserted.
  const insert = await db.from("enrollments").upsert({ user_id: userId, course_slug: course.slug, stripe_session_id: session.id }, { onConflict: "user_id,course_slug", ignoreDuplicates: true }).select("course_slug");
  if (insert.error) return { ok: false, reason: insert.error.message };
  const granted = (insert.data ?? []).length > 0;
  if (granted && session.customer_details?.email) {
    await sendEmail(session.customer_details.email, receiptEmail({
      course: course.title,
      amount: formatAmount(session.amount_total, session.currency),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      orderId: session.id,
      startUrl: `${siteUrl()}${lessonHref(course.slug, course.lessons[0].slug)}`,
    }));
  }
  return { ok: true, granted };
}
