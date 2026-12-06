import Link from "next/link";
import { Suspense } from "react";
import { ToolCard } from "@/components/Cards";
import { Loading } from "@/components/Loading";
import { Footer, TopBar } from "@/components/TopBar";
import { artFor, ButtonLink, Icon, ProgressBar, SectionHead, Thumb } from "@/components/ui";
import { getTool, lessonHref } from "@/lib/content";
import { completedCount, earnedToolSlugs, hasFinished, isComplete, myCourses, nextLesson, requireLearner, toolSource, totalHoursSaved } from "@/lib/learner";
import { formatHours } from "@/lib/value";

async function Hub() {
  const learner = await requireLearner("/hub");
  const current = nextLesson(learner);
  const earned = earnedToolSlugs(learner);
  // Fill the last row of four with the next locked tools from the course in progress.
  const upcoming = current ? current.course.lessons.filter((l) => !isComplete(learner, current.course.slug, l.slug) && !earned.includes(l.tool)).slice(0, (4 - (earned.length % 4)) % 4 || 4) : [];
  const enrolled = myCourses(learner);
  const hours = totalHoursSaved(learner);
  return (
    <>
      <TopBar learner={learner} />
      <main className="wrap flex flex-col gap-16 pt-12">
        <h1 className="text-[36px] font-semibold tracking-[-0.035em] md:text-[48px]">{learner.firstName ? `Welcome back, ${learner.firstName}` : "Welcome back"}</h1>

        <div className="grid gap-5 lg:grid-cols-3">
          {current ? (
            <section aria-label="Continue learning" className="flex flex-col gap-6 rounded-[28px] bg-surf p-6 sm:flex-row sm:items-center lg:col-span-2">
              <div className="w-full sm:max-w-[300px]"><Thumb art={artFor(getTool(current.lesson.tool)?.kind ?? "")} duration={`${current.lesson.minutes} min`} /></div>
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <div className="text-[13px] font-medium text-mute">Lesson {current.index + 1} of {current.course.lessons.length}</div>
                <div className="text-[24px] font-semibold leading-[1.15] tracking-[-0.025em]">{current.lesson.title}</div>
                <ProgressBar value={completedCount(learner, current.course) / current.course.lessons.length} label={`${completedCount(learner, current.course)} of ${current.course.lessons.length} lessons complete`} />
                <div><ButtonLink href={lessonHref(current.course.slug, current.lesson.slug)}><Icon name="play" size={14} solid />{completedCount(learner, current.course) === 0 && current.index === 0 ? "Start" : "Resume"}</ButtonLink></div>
              </div>
            </section>
          ) : (
            <section aria-label="Continue learning" className="flex flex-col items-start justify-center gap-4 rounded-[28px] bg-surf p-8 lg:col-span-2">
              <div className="text-[24px] font-semibold tracking-[-0.025em]">You have finished every lesson.</div>
              <ButtonLink href="/#courses">Browse courses</ButtonLink>
            </section>
          )}
          <section aria-label="Your time saved" className="flex flex-col justify-center gap-1 rounded-[28px] bg-acc-tint p-8 text-acc-deep">
            <span className="text-[72px] font-semibold leading-none tracking-[-0.05em] tabular-nums">{formatHours(hours)}</span>
            <span className="text-[17px] font-medium">hours saved each month</span>
            <span className="pt-2 text-xs">{learner.mode === "demo" ? "Sample numbers" : "From the numbers you entered"}</span>
          </section>
        </div>

        <section className="flex flex-col gap-8">
          <SectionHead title="My toolkit" sub={`${earned.length} earned`} />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {earned.map((s) => <ToolCard key={s} tool={getTool(s)!} source={toolSource(s)} earned />)}
            {current ? upcoming.map((l) => <ToolCard key={l.slug} tool={getTool(l.tool)!} source={`Lesson ${current.course.lessons.indexOf(l) + 1}`} earned={false} />) : null}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <SectionHead title="My courses" />
          <div className="flex flex-col gap-3">
            {enrolled.map((c) => {
              const n = completedCount(learner, c);
              return (
                <div key={c.slug} className="flex flex-wrap items-center gap-4 rounded-[20px] bg-surf px-6 py-5">
                  <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1"><span className="text-[17px] font-semibold tracking-[-0.015em]">{c.title}</span><span className="text-sm text-mute">{n} of {c.lessons.length} lessons</span></div>
                  {hasFinished(learner, c) ? (
                    <ButtonLink href={`/certificate/${c.slug}`} variant="secondary" className="min-h-11 bg-white text-sm"><Icon name="award" size={16} />Certificate</ButtonLink>
                  ) : (
                    <>
                      <div className="min-w-0 flex-[1_1_180px]"><ProgressBar value={n / c.lessons.length} label={`${n} of ${c.lessons.length} lessons complete`} /></div>
                      <ButtonLink href={lessonHref(c.slug, (c.lessons.find((l) => !isComplete(learner, c.slug, l.slug)) ?? c.lessons[0]).slug)} variant="secondary" className="min-h-11 bg-white text-sm">{n === 0 ? "Start" : "Resume"}</ButtonLink>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <Link href="/#courses" className="text-[15px] font-medium text-acc no-underline hover:underline">Browse more courses</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default function HubPage() {
  return <Suspense fallback={<Loading />}><Hub /></Suspense>;
}
