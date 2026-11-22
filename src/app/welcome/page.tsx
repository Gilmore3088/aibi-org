import Link from "next/link";
import { CheckoutSteps } from "@/components/Checkout";
import { ChoiceCards } from "@/components/Interactive";
import { MiniHeader } from "@/components/TopBar";
import { ButtonLink, Eyebrow, Icon } from "@/components/ui";
import { getCourse, lessonHref } from "@/lib/content";

const TASKS = [
  { title: "Summarizing long documents", detail: "Loan packages, policies, reports" },
  { title: "Writing letters and emails", detail: "Customers, members, colleagues" },
  { title: "Turning meetings into actions", detail: "Notes, decisions, follow-ups" },
  { title: "Rewriting procedures", detail: "Clear steps for staff" },
];

function Question({ n, title, sub }: { n: number; title: string; sub: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-xs font-bold tracking-[0.06em] text-mute">QUESTION {n} OF 2</div>
      <h2 className="text-[19px] font-bold tracking-[-0.015em]">{title}</h2>
      <p className="text-sm text-mute">{sub}</p>
    </div>
  );
}

export default function WelcomePage() {
  const course = getCourse("ai-foundations-for-bankers")!;
  const plan = course.lessons.slice(0, 3);
  return (
    <>
      <MiniHeader right={<Link href="/hub" className="text-sm font-semibold text-acc">Skip setup</Link>} />
      <main className="wrap flex flex-col gap-7 pb-[72px] pt-10">
        <CheckoutSteps current={3} />
        <div role="status" className="flex items-center gap-3.5 rounded-xl bg-acc-tint px-[18px] py-4">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={16} /></span>
          <div className="flex flex-col gap-0.5"><span className="text-base font-bold text-acc-deep">{course.title} is yours.</span><span className="text-sm text-acc-deep">Your receipt and sign-in link are sent by email once payments are connected.</span></div>
        </div>
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-8">
            <div className="flex flex-col gap-2"><h1 className="text-[32px] font-bold tracking-[-0.03em]">Two questions, then your first lesson</h1><p className="text-base text-body">Your answers set your lesson order and let us show the time each tool saves you.</p></div>
            <div className="flex flex-col gap-3.5"><Question n={1} title="Which task do you most want to do faster?" sub="We start you on the lesson that covers it." /><ChoiceCards options={TASKS} /></div>
            <div className="flex flex-col gap-3.5">
              <Question n={2} title="About how many hours a week do you spend on it?" sub="Your own estimate. We use it only to show your time saved." />
              <div className="flex items-center gap-3">
                <label htmlFor="hours" className="sr-only">Hours a week</label>
                <input id="hours" type="number" min={0} defaultValue={6} className="h-[52px] w-24 rounded-[10px] border border-rule px-3.5 text-right text-lg font-semibold" />
                <span className="text-[15px] text-body">hours a week</span>
              </div>
            </div>
          </div>
          <aside aria-label="Your plan" className="flex min-w-0 max-w-[440px] flex-[1_1_340px] flex-col gap-4 rounded-2xl border border-line p-[22px] shadow-card">
            <Eyebrow tone="acc">Your plan</Eyebrow>
            <div className="text-[19px] font-bold leading-tight tracking-[-0.015em]">Start with safe habits, then go straight to summarizing documents</div>
            <ol className="flex flex-col border-b border-line">
              {plan.map((l, i) => (
                <li key={l.slug} className="flex items-center gap-3 border-t border-line py-3">
                  <span className={`flex size-[26px] shrink-0 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? "bg-ink text-white" : "border-[1.5px] border-rule text-mute"}`}>{i + 1}</span>
                  <span className={`min-w-0 flex-1 text-sm ${i === 0 ? "font-semibold" : ""}`}>{l.title}</span>
                  <span className="text-xs text-mute">{l.minutes} min</span>
                </li>
              ))}
            </ol>
            <p className="text-[13px] text-mute">Then {course.lessons.length - plan.length} more lessons in the order that suits your role.</p>
            <ButtonLink href={lessonHref(course.slug, plan[0].slug)} className="min-h-[54px] text-base"><Icon name="play" size={15} solid />Start lesson 1</ButtonLink>
          </aside>
        </div>
      </main>
    </>
  );
}
