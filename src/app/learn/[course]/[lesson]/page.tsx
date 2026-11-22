import { LessonHeading, LessonShell, loadLesson } from "@/components/lesson/LessonShell";
import { NextBar } from "@/components/lesson/NextBar";
import { StepTracker } from "@/components/lesson/StepTracker";
import { Compare, VideoPlayer } from "@/components/lesson/Watch";
import { Sources } from "@/components/Sources";
import { ButtonLink, Icon } from "@/components/ui";
import { lessonParams } from "@/lib/params";

export const generateStaticParams = lessonParams;

export default async function WatchPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const ctx = await loadLesson(params);
  return (
    <LessonShell {...ctx} mode="ask">
      {(body) => (
        <>
          <LessonHeading ctx={ctx} sub={body.summary} />
          <StepTracker base={ctx.base} current={3} />
          <VideoPlayer body={body} />
          <h2 className="border-b border-line pb-3 text-sm font-semibold">Wrong way and right way</h2>
          <Compare body={body} />
          <NextBar text="write the request yourself and get feedback from the coach. About 4 minutes." label="Start practice" href={`${ctx.base}/practice`} backHref="/hub" />
          <Sources ids={body.sources} />
          <div className="sticky bottom-0 -mx-5 border-t border-line bg-white px-5 py-3 lg:hidden">
            <ButtonLink href={`${ctx.base}/practice`} className="w-full">Start practice<Icon name="arrow" size={16} /></ButtonLink>
          </div>
        </>
      )}
    </LessonShell>
  );
}
