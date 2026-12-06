import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { LessonHeading, LessonShell, loadLesson } from "@/components/lesson/LessonShell";
import { NextBar } from "@/components/lesson/NextBar";
import { StepTracker } from "@/components/ui";
import { Compare, Transcript, VideoPlayer } from "@/components/lesson/Watch";
import { canOpen } from "@/lib/learner";
import { reachOf } from "@/lib/progress";
import { videoSource } from "@/lib/video";
import { Sources } from "@/components/Sources";
import { ButtonLink, Icon } from "@/components/ui";
import { lessonParams } from "@/lib/params";

export const generateStaticParams = lessonParams;

async function Body({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const ctx = await loadLesson(params);
  const source = videoSource(ctx.lesson.body.video, canOpen(ctx.learner, ctx.course, ctx.lesson));
  const reach = reachOf(ctx.learner, ctx.course.slug, ctx.lesson.slug);
  return (
    <LessonShell {...ctx} mode="ask">
      {(body) => (
        <>
          <LessonHeading ctx={ctx} />
          <StepTracker base={ctx.base} current={3} reach={reach} />
          <VideoPlayer body={body} source={source} title={ctx.lesson.title} />
          <Compare body={body} />
          <Transcript lesson={ctx.lesson} open={source.kind === "none" || source.kind === "unavailable"} />
          <NextBar text="write it yourself. About 4 minutes." label="Start practice" href={`${ctx.base}/practice`} backHref="/hub" />
          <Sources ids={body.sources} />
          <div className="sticky bottom-0 -mx-5 border-t border-line bg-white px-5 py-3 lg:hidden">
            <ButtonLink href={`${ctx.base}/practice`} className="w-full">Start practice<Icon name="arrow" size={16} /></ButtonLink>
          </div>
        </>
      )}
    </LessonShell>
  );
}

export default function WatchPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  return <Suspense fallback={<Loading />}><Body params={params} /></Suspense>;
}
