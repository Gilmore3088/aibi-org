import Link from "next/link";
import type { Course, Lesson, Tool } from "@/content/schema";
import { getTool, lessonHref, totalMinutes } from "@/lib/content";
import { DocThumb, Thumb } from "./Thumb";
import { Icon } from "./ui";

export function LessonCard({ course, lesson, tint }: { course: Course; lesson: Lesson; tint: number }) {
  return (
    <Link href={lessonHref(course.slug, lesson.slug)} className="group flex flex-col gap-3 text-ink no-underline">
      <Thumb title={lesson.cover} tint={tint} video duration={`${lesson.minutes} min`} tag="Free" />
      <span className="flex flex-col gap-1">
        <span className="text-base font-semibold leading-snug tracking-[-0.01em] group-hover:text-acc">{lesson.title}</span>
        <span className="text-[13px] leading-snug text-mute">You keep: {getTool(lesson.tool)?.title.toLowerCase()}</span>
      </span>
    </Link>
  );
}

export function CourseCard({ course, tint }: { course: Course; tint: number }) {
  const soon = course.status === "soon";
  const hours = Math.round(totalMinutes(course) / 60);
  const meta = soon ? course.kind : `${course.lessons.length} lessons · about ${hours} ${hours === 1 ? "hour" : "hours"} · ${course.level}`;
  return (
    <Link href={`/courses/${course.slug}`} className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-white text-ink no-underline hover:shadow-card">
      <span className="block px-2.5 pt-2.5"><Thumb title={course.cover} tint={tint} tag={soon ? "Coming soon" : course.price === "Free" ? "Free" : "Certificate"} /></span>
      <span className="flex flex-1 flex-col gap-2 px-[18px] pb-[18px] pt-4">
        <span className="text-[17px] font-bold leading-tight tracking-[-0.015em]">{course.title}</span>
        <span className="text-[13px] text-mute">{meta}</span>
        <span className="text-sm leading-normal text-body">{course.blurb}</span>
        <span className="mt-auto flex items-center justify-between border-t border-line pt-3.5">
          <span className={`text-base font-bold ${soon ? "text-mute" : ""}`}>{course.price}</span>
          <span className="text-[13px] font-semibold text-acc">{soon ? "Notify me" : "View course"}</span>
        </span>
      </span>
    </Link>
  );
}

export function ToolCard({ tool, source, earned }: { tool: Tool; source: string; earned: boolean }) {
  if (!earned) {
    return (
      <div className="flex flex-col gap-3.5 rounded-[14px] border border-dashed border-rule bg-surf p-[18px]">
        <span className="flex items-start gap-3.5">
          <span className="flex h-[60px] w-12 shrink-0 items-center justify-center rounded-[5px] border border-dashed border-rule text-mute"><Icon name="lock" size={16} /></span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-xs text-mute">{tool.kind}</span>
            <span className="text-base font-semibold leading-snug text-body">{tool.title}</span>
          </span>
        </span>
        <span className="border-t border-line pt-3 text-[13px] text-mute">{source}</span>
      </div>
    );
  }
  return (
    <Link href={`/toolkit/${tool.slug}`} className="flex flex-col gap-3.5 rounded-[14px] border border-line bg-white p-[18px] text-ink no-underline hover:shadow-card">
      <span className="flex items-start gap-3.5">
        <DocThumb />
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-xs text-mute">{tool.kind} · {source}</span>
          <span className="text-base font-bold leading-snug tracking-[-0.01em]">{tool.title}</span>
        </span>
      </span>
      <span className="flex items-center justify-between border-t border-line pt-3 text-[13px]">
        <span className="font-semibold text-acc">Open tool</span>
        <span className="flex items-center gap-1.5 text-mute"><Icon name="doc" size={14} />{tool.kind}</span>
      </span>
    </Link>
  );
}
