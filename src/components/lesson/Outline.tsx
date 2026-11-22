import Link from "next/link";
import type { Course } from "@/content/schema";
import { lessonHref, modulesOf } from "@/lib/content";
import { completedCount, isComplete } from "@/lib/demo";
import { Icon, ProgressBar } from "../ui";

export function Outline({ course, currentSlug }: { course: Course; currentSlug: string }) {
  const done = completedCount(course.slug);
  return (
    <aside aria-label="Course outline" className="flex w-full flex-col gap-5 border-b border-line bg-surf px-3 pb-7 pt-5 lg:w-[304px] lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="flex flex-col gap-3 px-3">
        <Link href="/hub" className="text-[13px] font-medium text-mute no-underline hover:text-acc">My learning</Link>
        <div className="text-[17px] font-bold leading-tight tracking-[-0.01em]">{course.title}</div>
        <ProgressBar value={done / course.lessons.length} label={`${done} of ${course.lessons.length} lessons complete`} />
        <div className="flex justify-between text-xs text-mute"><span>{done} of {course.lessons.length} lessons complete</span><span>{done} tools earned</span></div>
      </div>
      <Link href={`/courses/${course.slug}`} className="mx-3 text-sm font-semibold text-acc lg:hidden">View all {course.lessons.length} lessons</Link>
      {modulesOf(course).map((m) => (
        <div key={m.name} className="hidden flex-col gap-0.5 lg:flex">
          <div className="px-3 pb-1.5 text-xs font-bold uppercase tracking-[0.06em] text-mute">{m.name}</div>
          {m.lessons.map(({ lesson, n }) => {
            const current = lesson.slug === currentSlug;
            const complete = isComplete(course.slug, lesson.slug);
            return (
              <Link
                key={lesson.slug}
                href={lessonHref(course.slug, lesson.slug)}
                aria-current={current ? "page" : undefined}
                className={`flex items-start gap-3 rounded-lg px-3 py-[11px] text-ink no-underline ${current ? "bg-white shadow-[0_0_0_1px_var(--color-line),0_1px_3px_rgb(25_27_23/0.06)]" : "hover:bg-white/60"}`}
              >
                <span className={`flex size-[22px] shrink-0 items-center justify-center rounded-full ${complete ? "bg-acc text-white" : current ? "bg-ink text-white" : "border-[1.5px] border-rule"}`}>
                  {complete ? <Icon name="check" size={13} /> : current ? <Icon name="play" size={11} solid /> : null}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className={`text-sm leading-snug ${current ? "font-semibold" : ""}`}>{n}. {lesson.title}</span>
                  <span className="text-xs text-mute">{lesson.minutes} min{current && !complete ? " · In progress" : ""}</span>
                </span>
              </Link>
            );
          })}
        </div>
      ))}
      <div className="mx-3 hidden items-center gap-2.5 rounded-lg border border-dashed border-rule p-3.5 text-[13px] text-mute lg:flex">
        <Icon name="lock" size={16} /><span>Certificate unlocks after lesson {course.lessons.length}</span>
      </div>
    </aside>
  );
}
