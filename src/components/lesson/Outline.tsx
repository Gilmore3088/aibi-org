import Link from "next/link";
import type { Course } from "@/content/schema";
import { lessonHref, modulesOf } from "@/lib/content";
import { canOpen, completedCount, isComplete, type Learner } from "@/lib/learner-state";
import { Icon, ProgressBar } from "../ui";

export function Outline({ course, currentSlug, learner }: { course: Course; currentSlug: string; learner: Learner }) {
  const done = completedCount(learner, course);
  return (
    <aside aria-label="Course outline" data-behind-sheet className="flex w-full flex-col gap-6 bg-surf px-4 pb-8 pt-6 lg:w-[288px] lg:shrink-0">
      <div className="flex flex-col gap-3 px-2">
        <Link href="/hub" className="flex items-center gap-1 text-[13px] font-medium text-mute no-underline hover:text-acc"><Icon name="back" size={14} />My learning</Link>
        <div className="text-[17px] font-semibold leading-tight tracking-[-0.015em]">{course.title}</div>
        <ProgressBar value={done / course.lessons.length} label={`${done} of ${course.lessons.length} lessons complete`} />
        <div className="text-xs text-mute">{done} of {course.lessons.length} complete</div>
      </div>
      <Link href={`/courses/${course.slug}`} className="mx-2 text-sm font-medium text-acc no-underline lg:hidden">All {course.lessons.length} lessons</Link>
      {modulesOf(course).map((m) => (
        <div key={m.name} className="hidden flex-col gap-0.5 lg:flex">
          <div className="px-2 pb-1 text-xs font-medium text-mute">{m.name}</div>
          {m.lessons.map(({ lesson }) => {
            const current = lesson.slug === currentSlug;
            const complete = isComplete(learner, course.slug, lesson.slug);
            const locked = !canOpen(learner, course, lesson);
            return (
              <Link key={lesson.slug} href={lessonHref(course.slug, lesson.slug)} aria-current={current ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-ink no-underline ${current ? "bg-white shadow-[0_1px_4px_rgb(0_0_0/0.08)]" : "hover:bg-white/70"}`}>
                <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${complete ? "bg-acc text-white" : current ? "bg-ink text-white" : "ring-[1.5px] ring-inset ring-rule"}`}>
                  {complete ? <><Icon name="check" size={12} /><span className="sr-only">Complete: </span></> : current ? <Icon name="play" size={9} solid /> : null}
                </span>
                <span className={`min-w-0 flex-1 text-sm leading-snug ${current ? "font-semibold" : ""}`}>{lesson.title}</span>
                {locked ? <><Icon name="lock" size={13} className="text-mute" /><span className="sr-only">Needs the course</span></> : null}
              </Link>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
