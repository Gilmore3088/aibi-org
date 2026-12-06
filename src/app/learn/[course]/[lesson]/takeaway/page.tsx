import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { LessonShell, loadLesson } from "@/components/lesson/LessonShell";
import { StepTracker } from "@/components/ui";
import { artFor, Thumb, ToolSheet } from "@/components/ui";
import { ButtonLink, Icon } from "@/components/ui";
import { ValueReceipt } from "@/components/ValueReceipt";
import { getTool, lessonHref } from "@/lib/content";
import { lessonParams } from "@/lib/params";

export const generateStaticParams = lessonParams;

async function Body({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const ctx = await loadLesson(params, "takeaway");
  const tool = getTool(ctx.lesson.tool)!;
  const next = ctx.next;
  return (
    <LessonShell {...ctx} mode="review">
      {() => (
        <>
          <StepTracker base={ctx.base} current={6} />
          <div className="flex flex-col items-center gap-4 pt-4 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={28} /></span>
            <h1 className="max-w-[560px] text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[44px]">{tool.title}</h1>
            <p className="text-[17px] text-mute">Saved to your toolkit.</p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <a href={`/api/tools/${tool.slug}/download?format=docx`} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-acc px-6 text-[15px] font-semibold text-white no-underline hover:bg-acc-deep"><Icon name="download" size={16} />Download</a>
              <ButtonLink href={`/toolkit/${tool.slug}`} variant="secondary">Open the tool</ButtonLink>
            </div>
          </div>
          <ToolSheet tool={tool} limit={2} />
          <ValueReceipt tool={tool.slug} initial={ctx.learner.receipts[tool.slug] ?? (ctx.learner.mode === "demo" ? { before: 60, after: 15, perMonth: 8 } : null)} mode={ctx.learner.mode} />
          {next ? (
            <section aria-label="Up next" className="flex flex-wrap items-center gap-6 rounded-[24px] bg-surf p-5">
              <div className="w-full max-w-[200px]"><Thumb art={artFor(getTool(next.tool)?.kind ?? "")} duration={`${next.minutes} min`} /></div>
              <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-1">
                <div className="text-[13px] font-medium text-mute">Up next</div>
                <div className="text-[20px] font-semibold leading-tight tracking-[-0.02em]">{next.title}</div>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href="/hub" variant="secondary" className="bg-white">Done for today</ButtonLink>
                <ButtonLink href={lessonHref(ctx.course.slug, next.slug)}>Start lesson {ctx.index + 2}<Icon name="arrow" size={16} /></ButtonLink>
              </div>
            </section>
          ) : (
            <ButtonLink href={`/certificate/${ctx.course.slug}`} className="self-center">View your certificate<Icon name="arrow" size={16} /></ButtonLink>
          )}
        </>
      )}
    </LessonShell>
  );
}

export default function TakeawayPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  return <Suspense fallback={<Loading />}><Body params={params} /></Suspense>;
}
