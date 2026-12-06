import Link from "next/link";
import { Suspense } from "react";
import { saveSetup } from "@/app/actions/account";
import { CheckoutSteps } from "@/components/Checkout";
import { ChoiceCards } from "@/components/Interactive";
import { Loading } from "@/components/Loading";
import { MiniHeader } from "@/components/TopBar";
import { artFor, Button, Icon, Thumb } from "@/components/ui";
import { getCourse, getTool } from "@/lib/content";
import { isFree, requireLearner } from "@/lib/learner";

const TASKS = [
  { title: "Summarizing long documents", detail: "Loan packages, policies, reports" },
  { title: "Writing letters and emails", detail: "Customers, members, colleagues" },
  { title: "Turning meetings into actions", detail: "Notes, decisions, follow-ups" },
  { title: "Rewriting procedures", detail: "Clear steps for staff" },
];

async function Body({ searchParams }: { searchParams: Promise<{ course?: string; error?: string }> }) {
  const { course: slug, error } = await searchParams;
  const learner = await requireLearner(slug ? `/welcome?course=${slug}` : "/welcome");
  const found = getCourse(slug ?? "");
  const course = found && found.status === "available" ? found : getCourse("your-first-hour-with-ai")!;
  const first = course.lessons[0];
  // A paid course that is not owned yet still needs payment before the first lesson.
  const toPay = !isFree(course) && !learner.owned.includes(course.slug);
  return (
    <>
      {isFree(course) ? null : <CheckoutSteps current={toPay ? 2 : 3} />}
      <div role="status" className="flex flex-col items-center gap-5 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={26} /></span>
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[48px]">You&apos;re in.</h1>
        <p className="text-[17px] text-mute">Two questions, then {toPay ? "payment" : "your first lesson"}.</p>
      </div>
      <form action={saveSetup} className="flex w-full max-w-[640px] flex-col gap-10">
        <input type="hidden" name="course" value={course.slug} />
        {error ? <p role="alert" className="rounded-[14px] bg-rust-tint px-4 py-3 text-sm font-medium text-rust-deep">We could not save your answers. Try again.</p> : null}
        <section className="flex flex-col gap-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em]">What do you want to do faster?</h2>
          <ChoiceCards options={TASKS} name="task" />
        </section>
        <section className="flex flex-col gap-4">
          <h2 id="welcome-hours-q" className="text-[22px] font-semibold tracking-[-0.02em]">How many hours a week does it take?</h2>
          <div className="flex items-center gap-3">
            <input id="welcome-hours" name="hours" aria-labelledby="welcome-hours-q" type="number" min={0} max={168} step="0.5" defaultValue={6} className="h-[56px] w-28 rounded-[14px] border border-soft px-4 text-center text-[22px] font-semibold" />
            <span className="text-[17px] text-mute">hours</span>
          </div>
        </section>
        <section aria-label={toPay ? "Your course" : "Your first lesson"} className="flex flex-wrap items-center gap-5 rounded-[24px] bg-surf p-4 pr-6">
          <div className="w-40 shrink-0"><Thumb art={toPay ? "course" : artFor(getTool(first.tool)?.kind ?? "")} duration={toPay ? undefined : `${first.minutes} min`} /></div>
          <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-1"><span className="text-sm text-mute">{toPay ? course.price : "Lesson 1"}</span><span className="text-[19px] font-semibold leading-snug tracking-[-0.015em]">{toPay ? course.title : first.title}</span></div>
          <Button type="submit" className="min-h-[52px] px-7 text-[17px]">{toPay ? "Pay" : <><Icon name="play" size={14} solid />Start</>}</Button>
        </section>
      </form>
    </>
  );
}

export default function WelcomePage({ searchParams }: { searchParams: Promise<{ course?: string; error?: string }> }) {
  return (
    <>
      <MiniHeader right={<Link href="/hub" className="text-sm font-medium text-acc no-underline hover:underline">Skip</Link>} />
      <main className="wrap flex flex-col items-center gap-10 pb-20 pt-12">
        <Suspense fallback={<Loading />}><Body searchParams={searchParams} /></Suspense>
      </main>
    </>
  );
}
