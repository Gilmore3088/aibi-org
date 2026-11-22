import Link from "next/link";
import { ToolCard } from "@/components/Cards";
import { Thumb } from "@/components/Thumb";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Eyebrow, Icon, ProgressBar, SectionHead } from "@/components/ui";
import { courses, getLesson, getTool, lessonHref } from "@/lib/content";
import { completedCount, demo, isComplete } from "@/lib/demo";
import { earnedToolSlugs, toolSource, totalHoursSaved } from "@/lib/learner";
import { formatHours } from "@/lib/value";

export default function HubPage() {
  const current = getLesson(demo.currentCourse, demo.currentLesson)!;
  const course = current.course;
  const done = completedCount(course.slug);
  const earned = earnedToolSlugs().filter((s) => course.lessons.some((l) => l.tool === s));
  const upcoming = course.lessons.filter((l) => !isComplete(course.slug, l.slug)).slice(0, 3);
  const enrolled = courses.filter((c) => demo.completed[c.slug]);
  const receiptCount = earnedToolSlugs().filter((s) => demo.receipts[s]).length;
  return (
    <>
      <TopBar signedIn />
      <main className="wrap flex flex-col gap-11 pt-9">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[32px] font-bold tracking-[-0.03em]">Welcome back, {demo.firstName}</h1>
          <p className="text-base text-mute">You are {done} lessons in. Your next one takes {current.lesson.minutes} minutes.</p>
        </div>

        <div className="flex flex-wrap items-stretch gap-5">
          <section aria-label="Continue learning" className="flex min-w-0 flex-[2_1_520px] flex-wrap items-center gap-[22px] rounded-2xl border border-line p-[18px]">
            <div className="w-full max-w-[280px]"><Thumb title={current.lesson.cover} tint={2} video duration={`${current.lesson.minutes} min`} /></div>
            <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2.5">
              <Eyebrow>Continue · Lesson {current.index + 1} of {course.lessons.length}</Eyebrow>
              <div className="text-[22px] font-bold leading-tight tracking-[-0.02em]">{current.lesson.title}</div>
              <div className="text-sm text-mute">You keep: {getTool(current.lesson.tool)?.title.toLowerCase()}</div>
              <ProgressBar value={done / course.lessons.length} label={`${done} of ${course.lessons.length} lessons complete`} />
              <div><ButtonLink href={lessonHref(course.slug, current.lesson.slug)}><Icon name="play" size={14} solid />Resume</ButtonLink></div>
            </div>
          </section>
          <section aria-label="Your time saved" className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5 rounded-2xl bg-acc-tint p-6 text-acc-deep">
            <Eyebrow tone="deep">Your time saved</Eyebrow>
            <div className="flex items-baseline gap-2.5"><span className="text-[54px] font-bold leading-none tracking-[-0.04em] tabular-nums">{formatHours(totalHoursSaved())}</span><span className="text-base font-semibold">hours each month</span></div>
            <p className="text-sm leading-normal">From sample entries for {receiptCount} tasks. You paid {course.price} for this course.</p>
          </section>
        </div>

        <section className="flex flex-col gap-5">
          <SectionHead title="My toolkit" sub={`${earned.length} of ${course.lessons.length} tools earned in this course. Open one to copy or download it.`} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {earned.map((s) => <ToolCard key={s} tool={getTool(s)!} source={toolSource(s)} earned />)}
            {upcoming.map((l) => <ToolCard key={l.slug} tool={getTool(l.tool)!} source={`Unlocks in lesson ${course.lessons.indexOf(l) + 1}`} earned={false} />)}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionHead title="My courses" />
          <div className="overflow-hidden rounded-[14px] border border-line">
            {enrolled.map((c, i) => {
              const n = completedCount(c.slug);
              const finished = n === c.lessons.length;
              return (
                <div key={c.slug} className={`flex flex-wrap items-center gap-4 px-5 py-[18px] ${i > 0 ? "border-t border-line" : ""}`}>
                  <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-1"><span className="text-base font-bold">{c.title}</span><span className="text-[13px] text-mute">{n} of {c.lessons.length} lessons complete</span></div>
                  {finished ? (
                    <>
                      <span className="flex items-center gap-2 text-sm font-semibold text-acc"><Icon name="check" size={16} />Complete</span>
                      <ButtonLink href={`/certificate/${c.slug}`} variant="secondary" className="min-h-11 text-sm"><Icon name="award" size={16} />View certificate</ButtonLink>
                    </>
                  ) : (
                    <>
                      <div className="min-w-0 flex-[1_1_200px]"><ProgressBar value={n / c.lessons.length} label={`${n} of ${c.lessons.length} lessons complete`} /></div>
                      <ButtonLink href={lessonHref(c.slug, (c.lessons.find((l) => !isComplete(c.slug, l.slug)) ?? c.lessons[0]).slug)} variant="secondary" className="min-h-11 text-sm">Resume</ButtonLink>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-[13px] text-mute">Looking for more? <Link href="/#courses" className="font-semibold text-acc">Browse courses</Link></p>
        </section>
      </main>
      <Footer />
    </>
  );
}
