import { DocumentViewer } from "@/components/lesson/DocumentViewer";
import { LessonHeading, LessonShell, loadLesson } from "@/components/lesson/LessonShell";
import { NextBar } from "@/components/lesson/NextBar";
import { StepTracker } from "@/components/lesson/StepTracker";
import { ButtonLink, Icon } from "@/components/ui";
import { lessonParams } from "@/lib/params";

export const generateStaticParams = lessonParams;

export default async function PracticePage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const ctx = await loadLesson(params);
  return (
    <LessonShell {...ctx} mode="practice">
      {(body) => (
        <>
          <LessonHeading ctx={ctx} title="Practice: write the request yourself" sub="Read the sample package, then write your request in the coach panel. You can try as many times as you like." />
          <StepTracker base={ctx.base} current={4} />
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line py-2.5 pl-2.5 pr-3.5">
            <div aria-hidden="true" className="flex aspect-video w-24 shrink-0 items-center justify-center rounded-md bg-poster">
              <span className="flex size-7 items-center justify-center rounded-full bg-ink text-white"><Icon name="play" size={12} solid /></span>
            </div>
            <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-0.5">
              <span className="text-sm font-semibold">Need a reminder?</span>
              <span className="text-[13px] text-mute">Rewatch the right way from {body.video.chapters[2].time}</span>
            </div>
            <ButtonLink href={ctx.base} variant="secondary">Rewatch</ButtonLink>
          </div>
          <div className="flex flex-col gap-2.5">
            <h2 className="text-sm font-bold">What the coach checks</h2>
            <ul className="flex flex-wrap gap-2.5">
              {body.practice.rubric.map((c, i) => (
                <li key={c.id} className="flex min-w-0 flex-[1_1_180px] items-start gap-2.5 rounded-[10px] border border-line px-3.5 py-3">
                  <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                  <span className="text-sm font-semibold leading-snug">{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <DocumentViewer sample={body.practice.sample} />
          <NextBar text="save your tool and see the time it saves you." label="Go to your takeaway" href={`${ctx.base}/takeaway`} backHref={ctx.base} />
        </>
      )}
    </LessonShell>
  );
}
