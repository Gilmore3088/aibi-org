import { notFound, redirect } from "next/navigation";
import type { ReactNode } from "react";
import type { Course, Lesson, LessonBody } from "@/content/schema";
import { getLesson, lessonHref } from "@/lib/content";
import { canOpen, getLearner, hasPassed, requireLearner, type Learner } from "@/lib/learner";
import { TopBar } from "../TopBar";
import { CoachPanel } from "./CoachPanel";
import { CoachSheet } from "./MobileLesson";
import { Outline } from "./Outline";

export type Stage = "watch" | "practice" | "takeaway";

/**
 * Finds the lesson and checks the learner may open this stage.
 * Watching a free lesson is open to anyone. Practice and takeaway need an account,
 * paid lessons need the course, and the takeaway needs a passed practice.
 * In demo mode nothing is saved, so every stage is open.
 */
export async function loadLesson(params: Promise<{ course: string; lesson: string }>, stage: Stage = "watch") {
  const { course, lesson } = await params;
  const found = getLesson(course, lesson);
  if (!found) notFound();
  const base = lessonHref(course, lesson);
  const learner: Learner = stage === "watch" ? await getLearner() : await requireLearner(`${base}/${stage}`);
  if (learner.mode === "account") {
    if (!canOpen(learner, found.course, found.lesson)) redirect(`/courses/${course}?locked=1`);
    if (stage === "takeaway" && !hasPassed(learner, course, lesson)) redirect(`${base}/practice`);
  }
  return { ...found, base, learner };
}

export function LessonHeading({ ctx, title, sub, lead }: { ctx: { course: Course; lesson: Lesson; index: number }; title?: string; sub?: string; lead?: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      {lead}
      <div className="flex flex-col gap-2">
        <div className="text-[13px] font-medium text-mute">Lesson {ctx.index + 1} · {ctx.lesson.minutes} min</div>
        <h1 className="max-w-[720px] text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[34px]">{title ?? ctx.lesson.title}</h1>
        {sub ? <div className="text-[17px] leading-normal text-mute">{sub}</div> : null}
      </div>
    </div>
  );
}

export function LessonShell({ course, lesson, base, mode, learner, children }: { course: Course; lesson: Lesson; base: string; mode: "ask" | "practice" | "review"; learner: Learner; children: (body: LessonBody) => ReactNode }) {
  const body = lesson.body;
  const coach = <CoachPanel key={mode} body={body} mode={mode} course={course.slug} lesson={lesson.slug} practiceHref={`${base}/practice`} takeawayHref={`${base}/takeaway`} />;
  return (
    <>
      <TopBar learner={learner} />
      <div className="flex flex-1 flex-col lg:flex-row lg:items-stretch">
        <Outline course={course} currentSlug={lesson.slug} learner={learner} />
        <main data-behind-sheet className={`flex min-w-0 flex-1 flex-col gap-7 px-5 pt-8 md:px-10 ${mode === "practice" ? "pb-28 lg:pb-14" : "pb-14"}`}>
          {children(body)}
        </main>
        {mode === "practice" ? <CoachSheet>{coach}</CoachSheet> : coach}
      </div>
    </>
  );
}
