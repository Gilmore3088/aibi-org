import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { DocumentViewer } from "@/components/lesson/DocumentViewer";
import { LessonHeading, LessonShell, loadLesson } from "@/components/lesson/LessonShell";
import { NextBar } from "@/components/lesson/NextBar";
import { Rubric } from "@/components/lesson/Rubric";
import { StepTracker } from "@/components/ui";
import { reachOf } from "@/lib/progress";
import { lessonParams } from "@/lib/params";

export const generateStaticParams = lessonParams;

async function Body({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const ctx = await loadLesson(params, "practice");
  return (
    <LessonShell {...ctx} mode="practice">
      {(body) => (
        <>
          <LessonHeading ctx={ctx} title="Now you write it" sub="Read the sample, then write your request in the coach panel." />
          <StepTracker base={ctx.base} current={4} reach={reachOf(ctx.learner, ctx.course.slug, ctx.lesson.slug)} />
          <Rubric rubric={body.practice.rubric} />
          <DocumentViewer sample={body.practice.sample} />
          {reachOf(ctx.learner, ctx.course.slug, ctx.lesson.slug) === 5 ? <NextBar text="your tool and the time it saves." label="Go to your takeaway" href={`${ctx.base}/takeaway`} backHref={ctx.base} /> : <p className="rounded-[24px] bg-surf px-6 py-4 text-sm"><span className="font-bold">Next: </span>pass the practice in the coach panel to unlock your tool.</p>}
        </>
      )}
    </LessonShell>
  );
}

export default function PracticePage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  return <Suspense fallback={<Loading />}><Body params={params} /></Suspense>;
}
