import Link from "next/link";
import type { Course, Lesson, Tool } from "@/content/schema";
import { getTool, lessonHref, totalMinutes } from "@/lib/content";
import { CourseCover, LessonCover, ToolCover } from "./Cover";
import { Icon } from "./ui";

const card = "group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white text-ink no-underline transition-shadow hover:shadow-[0_8px_28px_rgb(0_0_0/0.10)]";
const title = "text-[16px] font-semibold leading-snug tracking-[-0.01em] group-hover:text-acc";
const meta = "text-[13px] text-mute";

export function LessonCard({ course, lesson, n }: { course: Course; lesson: Lesson; n?: number }) {
  const tool = getTool(lesson.tool);
  return (
    <Link href={lessonHref(course.slug, lesson.slug)} className={card}>
      <div className="p-2 pb-0"><LessonCover lesson={lesson} n={n} badge={lesson.free ? "Free" : undefined} /></div>
      <span className="flex flex-1 flex-col gap-2 p-4">
        <span className={title}>{lesson.title}</span>
        {tool ? <span className={meta}>You keep: {tool.title}</span> : null}
        <span className={`mt-auto pt-1 ${meta}`}>Lesson · {lesson.minutes} min · Video, practice and tool</span>
      </span>
    </Link>
  );
}

export function CourseCard({ course }: { course: Course }) {
  const hours = Math.max(1, Math.round(totalMinutes(course) / 60));
  if (course.status === "soon") {
    // A course still being written gets a plain card: there is nothing real to show on a cover yet.
    return (
      <Link href={`/courses/${course.slug}`} className={`${card} gap-3 border-t-4 border-t-rule p-5`}>
        <span className="w-fit rounded bg-surf px-2 py-1 text-xs font-semibold text-body">Coming soon</span>
        <span className={title}>{course.title}</span>
        <span className="text-sm leading-snug text-body">{course.blurb}</span>
        <span className={`mt-auto pt-1 ${meta}`}>Course · AI Banking Institute</span>
      </Link>
    );
  }
  return (
    <Link href={`/courses/${course.slug}`} className={card}>
      <div className="p-2 pb-0"><CourseCover course={course} /></div>
      <span className="flex flex-1 flex-col gap-2 p-4">
        <span className={meta}>AI Banking Institute</span>
        <span className={title}>{course.title}</span>
        <span className="text-sm leading-snug text-body">{course.blurb}</span>
        <span className={`mt-auto pt-1 ${meta}`}>Course · {course.level} · {course.lessons.length} lessons · about {hours} {hours === 1 ? "hour" : "hours"}</span>
        <span className="text-[15px] font-bold">{course.price}</span>
      </span>
    </Link>
  );
}

export function ToolCard({ tool, source, earned }: { tool: Tool; source: string; earned: boolean }) {
  const inner = (
    <>
      <div className="p-2 pb-0"><ToolCover tool={tool} locked={!earned} /></div>
      <span className="flex flex-1 flex-col gap-1.5 p-4">
        <span className={earned ? title : "text-[16px] font-semibold leading-snug text-mute"}>{tool.title}</span>
        <span className={`flex items-center gap-1.5 ${meta}`}>{earned ? `${tool.kind} · ${source}` : <><Icon name="lock" size={13} />Unlocks in {source.toLowerCase()}</>}</span>
      </span>
    </>
  );
  return earned ? <Link href={`/toolkit/${tool.slug}`} className={card}>{inner}</Link> : <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surf">{inner}</div>;
}
