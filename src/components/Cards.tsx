import Link from "next/link";
import type { Course, Lesson, Tool } from "@/content/schema";
import { getTool, lessonHref } from "@/lib/content";
import { artFor, Thumb, type Art } from "./ui";

// Until real cover imagery exists, each course borrows the drawing closest to its subject.
const COURSE_ART: Record<string, Art> = { "ai-for-lenders": "doc", "ai-for-compliance": "shield", "ai-for-operations": "steps" };
import { Icon } from "./ui";

export function LessonCard({ course, lesson }: { course: Course; lesson: Lesson }) {
  const tool = getTool(lesson.tool);
  return (
    <Link href={lessonHref(course.slug, lesson.slug)} className="group flex flex-col gap-3.5 text-ink no-underline">
      <Thumb art={artFor(tool?.kind ?? "")} duration={`${lesson.minutes} min`} />
      <span className="text-[17px] font-semibold leading-snug tracking-[-0.015em] group-hover:text-acc">{lesson.title}</span>
    </Link>
  );
}

export function CourseCard({ course }: { course: Course }) {
  const soon = course.status === "soon";
  return (
    <Link href={`/courses/${course.slug}`} className="group flex flex-col gap-3.5 text-ink no-underline">
      <Thumb art={COURSE_ART[course.slug] ?? "course"} tag={soon ? "Coming soon" : undefined} />
      <span className="flex flex-col gap-1">
        <span className="text-[17px] font-semibold leading-snug tracking-[-0.015em] group-hover:text-acc">{course.title}</span>
        <span className="text-sm text-mute">{soon ? course.blurb : `${course.lessons.length} lessons · ${course.price}`}</span>
      </span>
    </Link>
  );
}

export function ToolCard({ tool, source, earned }: { tool: Tool; source: string; earned: boolean }) {
  const inner = (
    <>
      <div className={earned ? "" : "opacity-40 grayscale"}><Thumb art={artFor(tool.kind)} /></div>
      <span className="flex flex-col gap-1">
        <span className={`text-[17px] font-semibold leading-snug tracking-[-0.015em] ${earned ? "group-hover:text-acc" : "text-mute"}`}>{tool.title}</span>
        <span className="flex items-center gap-1.5 text-sm text-mute">{earned ? null : <Icon name="lock" size={13} />}{source}</span>
      </span>
    </>
  );
  return earned ? (
    <Link href={`/toolkit/${tool.slug}`} className="group flex flex-col gap-3.5 text-ink no-underline">{inner}</Link>
  ) : (
    <div className="flex flex-col gap-3.5">{inner}</div>
  );
}
