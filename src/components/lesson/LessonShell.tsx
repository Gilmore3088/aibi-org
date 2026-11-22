import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import type { Course, Lesson, LessonBody } from "@/content/schema";
import { getLesson, lessonHref } from "@/lib/content";
import { TopBar } from "../TopBar";
import { ButtonLink } from "../ui";
import { CoachPanel } from "./CoachPanel";
import { Outline } from "./Outline";

export type LessonContext = { course: Course; lesson: Lesson; body: LessonBody; index: number; next?: Lesson; base: string };

export async function loadLesson(params: Promise<{ course: string; lesson: string }>) {
  const { course, lesson } = await params;
  const found = getLesson(course, lesson);
  if (!found) notFound();
  return { ...found, base: lessonHref(course, lesson) };
}

export function LessonHeading({ ctx, title, sub, lead }: { ctx: { course: Course; lesson: Lesson; index: number }; title?: string; sub: string; lead?: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      {lead}
      <div className="flex flex-col gap-2">
        <div className="text-[13px] font-semibold text-mute">Lesson {ctx.index + 1} of {ctx.course.lessons.length} · {ctx.lesson.minutes} minutes</div>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.02em]">{title ?? ctx.lesson.title}</h1>
        <div className="text-[15px] leading-normal text-body">{sub}</div>
      </div>
    </div>
  );
}

export function LessonShell({ course, lesson, index, base, mode, children }: { course: Course; lesson: Lesson; index: number; base: string; mode: "ask" | "practice" | "review"; children: (body: LessonBody) => ReactNode }) {
  const body = lesson.body;
  return (
    <>
      <TopBar signedIn />
      <div className="flex flex-1 flex-col lg:flex-row lg:items-stretch">
        <Outline course={course} currentSlug={lesson.slug} />
        <main className="flex min-w-0 flex-1 flex-col gap-[22px] px-5 pb-12 pt-6 md:px-8">
          {body ? children(body) : (
            <>
              <LessonHeading ctx={{ course, lesson, index }} sub="This lesson's video, practice and tool have not been written yet." />
              <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-rule bg-surf p-6">
                <p className="max-w-[560px] text-[15px] leading-relaxed text-body">The demo has one complete lesson. Open it to see the full watch, practice and takeaway flow.</p>
                <ButtonLink href={lessonHref("ai-foundations-for-bankers", "summarize-and-verify")}>Open the complete lesson</ButtonLink>
              </div>
            </>
          )}
        </main>
        {body ? <CoachPanel key={mode} body={body} mode={mode} practiceHref={`${base}/practice`} takeawayHref={`${base}/takeaway`} /> : null}
      </div>
    </>
  );
}
