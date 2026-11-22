import { LessonHeading, LessonShell, loadLesson } from "@/components/lesson/LessonShell";
import { StepTracker } from "@/components/lesson/StepTracker";
import { Thumb, ToolSheet } from "@/components/Thumb";
import { ButtonLink, Eyebrow, Icon } from "@/components/ui";
import { ValueReceipt } from "@/components/ValueReceipt";
import { getTool, lessonHref } from "@/lib/content";
import { demo } from "@/lib/demo";
import { lessonParams } from "@/lib/params";

export const generateStaticParams = lessonParams;

export default async function TakeawayPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const ctx = await loadLesson(params);
  const tool = getTool(ctx.lesson.tool)!;
  const next = ctx.next;
  return (
    <LessonShell {...ctx} mode="review">
      {() => (
        <>
          <LessonHeading
            ctx={ctx}
            title={`You made: ${tool.title}`}
            sub="It is saved to your toolkit. Use it on your next real task."
            lead={<span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={22} /></span>}
          />
          <StepTracker base={ctx.base} current={6} />
          <div className="grid items-start gap-6 xl:grid-cols-2">
            <ToolSheet tool={tool} />
            <div className="flex flex-col gap-[18px]">
              <div className="flex items-center gap-2.5 rounded-[10px] bg-acc-tint px-3.5 py-3 text-sm font-semibold text-acc-deep"><Icon name="check" size={16} />Saved to your toolkit</div>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href={`/toolkit/${tool.slug}`} variant="secondary"><Icon name="doc" size={16} />Open the tool</ButtonLink>
                <a href={`/downloads/tools/${tool.slug}.docx`} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-rule bg-white px-5 text-[15px] font-semibold text-ink no-underline hover:bg-surf"><Icon name="download" size={16} />Download</a>
              </div>
              <ValueReceipt initial={demo.receipts[tool.slug] ?? { before: 60, after: 15, perMonth: 8 }} />
            </div>
          </div>
          {next ? (
            <section aria-label="Up next" className="flex flex-wrap items-center gap-5 rounded-[14px] border border-line p-4">
              <div className="w-full max-w-[220px]"><Thumb title={next.cover} tint={2} video duration={`${next.minutes} min`} /></div>
              <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5">
                <Eyebrow>Up next · Lesson {ctx.index + 2}</Eyebrow>
                <div className="text-[19px] font-bold leading-tight tracking-[-0.015em]">{next.title}</div>
                <div className="text-sm text-mute">{next.minutes} minutes · You keep: {getTool(next.tool)?.title.toLowerCase()}</div>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href="/hub" variant="secondary">Done for today</ButtonLink>
                <ButtonLink href={lessonHref(ctx.course.slug, next.slug)}>Start lesson {ctx.index + 2}<Icon name="arrow" size={16} /></ButtonLink>
              </div>
            </section>
          ) : (
            <ButtonLink href={`/certificate/${ctx.course.slug}`} className="self-start">View your certificate<Icon name="arrow" size={16} /></ButtonLink>
          )}
        </>
      )}
    </LessonShell>
  );
}
