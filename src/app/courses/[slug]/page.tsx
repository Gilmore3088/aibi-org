import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LockedNotice } from "@/components/LockedNotice";
import { Footer, TopBar } from "@/components/TopBar";
import { artFor, ButtonLink, Icon, SectionHead, Tag, Thumb } from "@/components/ui";
import { courses, getCourse, getTool, lessonHref, modulesOf, totalMinutes } from "@/lib/content";

export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const soon = course.status === "soon";
  const free = course.price === "Free";
  const count = course.lessons.length;
  const first = course.lessons[0];
  const hours = Math.max(1, Math.round(totalMinutes(course) / 60));
  return (
    <>
      <TopBar />
      <main>
        <section className="wrap flex flex-col items-center gap-6 pt-16 text-center md:pt-20">
          <Suspense><LockedNotice /></Suspense>
          <Tag>{soon ? "Coming soon" : course.kind}</Tag>
          <h1 className="max-w-[760px] text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[60px]">{course.title}</h1>
          <p className="max-w-[560px] text-pretty text-[19px] leading-normal text-mute">{course.summary}</p>
          {soon ? (
            <ButtonLink href="/#playbooks" variant="secondary" className="min-h-[52px] px-7 text-[17px]">Get the free playbooks</ButtonLink>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {free ? (
                  <ButtonLink href={lessonHref(course.slug, first.slug)} className="min-h-[52px] px-7 text-[17px]">Start free</ButtonLink>
                ) : (
                  <>
                    <ButtonLink href={`/join?course=${course.slug}`} className="min-h-[52px] px-7 text-[17px]">Buy for {course.price}</ButtonLink>
                    <ButtonLink href={lessonHref(course.slug, first.slug)} variant="secondary" className="min-h-[52px] px-7 text-[17px]"><Icon name="play" size={14} solid />Preview lesson 1</ButtonLink>
                  </>
                )}
              </div>
              <p className="text-[15px] text-mute">{count} lessons · about {hours} {hours === 1 ? "hour" : "hours"} · certificate</p>
            </>
          )}
        </section>

        <section className="wrap pt-12">
          <div className="mx-auto max-w-[880px]"><Thumb art="course" /></div>
        </section>

        {soon ? null : (
          <>
            <section className="wrap flex flex-col gap-8 pt-24">
              <SectionHead title={`${count} tools you keep`} />
              <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {course.lessons.map((l) => {
                  const tool = getTool(l.tool)!;
                  return (
                    <li key={l.slug} className="flex flex-col gap-3.5">
                      <Thumb art={artFor(tool.kind)} />
                      <span className="flex flex-col gap-1"><span className="text-[17px] font-semibold leading-snug tracking-[-0.015em]">{tool.title}</span><span className="text-sm text-mute">{tool.kind}</span></span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="wrap flex flex-col gap-8 pt-24">
              <SectionHead title="Lessons" />
              <div className="flex max-w-[760px] flex-col gap-10">
                {modulesOf(course).map((m) => (
                  <div key={m.name} className="flex flex-col gap-1">
                    <h3 className="pb-2 text-sm font-medium text-mute">{m.name}</h3>
                    <ol className="flex flex-col">
                      {m.lessons.map(({ lesson, n }) => (
                        <li key={lesson.slug} className="flex min-h-14 items-center gap-4 border-t border-line py-3">
                          <span className="w-6 text-sm text-mute">{n}</span>
                          <span className="min-w-0 flex-1 text-[17px] font-medium tracking-[-0.01em]">{lesson.title}</span>
                          <span className="whitespace-nowrap text-sm text-mute">{lesson.minutes} min</span>
                          <span className="flex w-[72px] justify-end">
                            {lesson.free ? <Link href={lessonHref(course.slug, lesson.slug)} className="text-sm font-medium text-acc no-underline hover:underline">Preview</Link> : <><Icon name="lock" size={15} className="text-rule" /><span className="sr-only">Included with purchase</span></>}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>

            {free ? null : (
              <section className="wrap pt-24">
                <div className="flex flex-col items-center gap-5 rounded-[28px] bg-surf px-6 py-14 text-center">
                  <h2 className="text-[28px] font-semibold tracking-[-0.03em] md:text-[36px]">Buying for a team?</h2>
                  <a href="mailto:[CONTACT EMAIL]" className="text-[17px] font-medium text-acc no-underline hover:underline">Tell us how many seats</a>
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
