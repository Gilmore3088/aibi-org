import { NextResponse, type NextRequest } from "next/server";
import { getCourse, lessonHref } from "@/lib/content";
import { features, siteUrl } from "@/lib/env";
import { getLearner, isFree } from "@/lib/learner";
import { createCheckoutSession, priceFor } from "@/lib/stripe";

/** Starts payment for a course and sends the learner to Stripe's checkout page. */
export async function GET(request: NextRequest) {
  const to = (path: string) => NextResponse.redirect(new URL(path, request.nextUrl.origin), 303);
  const course = getCourse(request.nextUrl.searchParams.get("course") ?? "");
  if (!course || course.status !== "available") return to("/#courses");
  const first = lessonHref(course.slug, course.lessons[0].slug);
  if (isFree(course)) return to(first);

  const learner = await getLearner();
  if (learner.mode === "demo") return to(first); // nothing to pay with in the demo
  if (!learner.userId) return to(`/join?course=${course.slug}`);
  if (learner.owned.includes(course.slug)) return to(first);

  const priceId = priceFor(course.slug);
  if (!features().payments || !priceId) return to(`/courses/${course.slug}?pay=off`);
  try {
    const session = await createCheckoutSession({
      priceId,
      courseSlug: course.slug,
      userId: learner.userId,
      email: learner.email,
      successUrl: `${siteUrl()}/checkout/complete?course=${course.slug}&session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${siteUrl()}/courses/${course.slug}`,
    });
    if (!session.url) throw new Error("Stripe returned no checkout address");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("checkout failed", error);
    return to(`/courses/${course.slug}?pay=error`);
  }
}
