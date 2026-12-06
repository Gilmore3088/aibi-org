import Link from "next/link";
import { Suspense } from "react";
import { CheckoutSteps } from "@/components/Checkout";
import { Loading } from "@/components/Loading";
import { MiniHeader } from "@/components/TopBar";
import { ButtonLink, Icon } from "@/components/ui";
import { getCourse, lessonHref } from "@/lib/content";
import { grantFromSession } from "@/lib/entitlements";
import { features } from "@/lib/env";
import { requireLearner } from "@/lib/learner";
import { getCheckoutSession } from "@/lib/stripe";

/** Where Stripe returns the learner after payment. */
async function Body({ searchParams }: { searchParams: Promise<{ course?: string; session_id?: string }> }) {
  const { course: slug, session_id: sessionId } = await searchParams;
  const course = getCourse(slug ?? "");
  const learner = await requireLearner(`/checkout/complete?course=${slug ?? ""}`);
  let owned = course ? learner.owned.includes(course.slug) : false;
  // The webhook usually arrives first. If it has not yet, ask Stripe directly so the learner is not left waiting.
  if (course && !owned && sessionId && learner.userId && features().payments) {
    try {
      const session = await getCheckoutSession(sessionId);
      if (session.client_reference_id === learner.userId && session.metadata?.course === course.slug) owned = (await grantFromSession(session)).ok;
    } catch (error) {
      console.error("could not confirm payment", error);
    }
  }
  if (!course || !owned) {
    return (
      <div className="flex max-w-[480px] flex-col items-center gap-5 text-center">
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[48px]">We could not confirm your payment yet.</h1>
        <p className="text-[17px] text-mute">If you paid, your course appears on your hub within a minute and a receipt is on its way. You have not been charged twice.</p>
        <ButtonLink href="/hub" className="min-h-[52px] px-7 text-[17px]">Go to my hub</ButtonLink>
        {course ? <Link href={`/courses/${course.slug}`} className="text-[15px] font-medium text-acc no-underline hover:underline">Back to the course</Link> : null}
      </div>
    );
  }
  return (
    <>
      <CheckoutSteps current={3} />
      <div role="status" className="flex flex-col items-center gap-5 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={26} /></span>
        <h1 className="max-w-[640px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[48px]">{course.title} is yours.</h1>
        <p className="text-[17px] text-mute">A receipt has been emailed to you.</p>
        <ButtonLink href={lessonHref(course.slug, course.lessons[0].slug)} className="min-h-[52px] px-7 text-[17px]"><Icon name="play" size={14} solid />Start lesson 1</ButtonLink>
      </div>
    </>
  );
}

export default function CheckoutCompletePage({ searchParams }: { searchParams: Promise<{ course?: string; session_id?: string }> }) {
  return (
    <>
      <MiniHeader right={<Link href="/hub" className="text-sm font-medium text-acc no-underline hover:underline">My hub</Link>} />
      <main className="wrap flex flex-col items-center gap-10 pb-20 pt-16">
        <Suspense fallback={<Loading />}><Body searchParams={searchParams} /></Suspense>
      </main>
    </>
  );
}
