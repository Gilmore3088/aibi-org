import Link from "next/link";
import { notFound } from "next/navigation";
import { DocThumb, Thumb } from "@/components/Thumb";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Icon, Tag, TickList, type IconName } from "@/components/ui";
import { courses, getCourse, getTool, lessonHref, modulesOf, totalMinutes } from "@/lib/content";

export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

const HOW: { icon: IconName; title: string; text: string }[] = [
  { icon: "play", title: "Watch", text: "One task done the wrong way, then the right way." },
  { icon: "chat", title: "Practice", text: "Try it on sample data while an AI coach scores you." },
  { icon: "doc", title: "Keep the tool", text: "Leave with a template you can use the same day." },
];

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
        <section className="border-b border-line bg-surf">
          <div className="wrap flex flex-wrap items-start gap-12 pb-12 pt-10">
            <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-[18px]">
              <nav aria-label="Breadcrumb" className="text-[13px] text-mute"><Link href="/#courses" className="text-mute">Courses</Link> / {course.title}</nav>
              <div><Tag>{course.kind}</Tag></div>
              <h1 className="text-[36px] font-bold leading-[1.06] tracking-[-0.035em] md:text-[46px]">{course.title}</h1>
              <p className="max-w-[600px] text-[19px] leading-normal text-body">{course.summary}</p>
              {soon ? null : (
                <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
                  <li className="flex items-center gap-2"><Icon name="play" size={14} solid />{count} lessons</li>
                  <li className="flex items-center gap-2"><Icon name="clock" size={16} />About {hours} {hours === 1 ? "hour" : "hours"}</li>
                  <li className="flex items-center gap-2"><Icon name="chat" size={16} />AI coach practice</li>
                  <li className="flex items-center gap-2"><Icon name="award" size={16} />Certificate</li>
                </ul>
              )}
              <p className="text-sm text-mute">For staff at a bank or credit union. No technical background needed.</p>
            </div>
            <aside className="min-w-0 max-w-[400px] flex-[1_1_320px] overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <div className="px-3 pt-3"><Thumb title={course.cover} tint={1} video={!soon} tag={soon ? "Coming soon" : free ? "Free" : "Certificate"} /></div>
              <div className="flex flex-col gap-4 px-[22px] pb-6 pt-5">
                {soon ? (
                  <>
                    <p className="text-[15px] leading-relaxed text-body">This course is planned and not yet available.</p>
                    <ButtonLink href="/#playbooks" variant="secondary">Get the free playbooks meanwhile</ButtonLink>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-2.5"><span className="text-[34px] font-bold tracking-[-0.03em]">{course.price}</span>{free ? null : <span className="text-sm text-mute">one payment</span>}</div>
                    <div className="flex flex-col gap-2.5">
                      {free ? <ButtonLink href={lessonHref(course.slug, first.slug)}>Start the course</ButtonLink> : <ButtonLink href={`/join?course=${course.slug}`}>Buy this course</ButtonLink>}
                      {free ? null : <ButtonLink href={lessonHref(course.slug, first.slug)} variant="secondary"><Icon name="play" size={14} solid />Preview lesson 1 free</ButtonLink>}
                    </div>
                    <TickList items={[`${count} video lessons with captions`, "AI coach practice in every lesson", `${count} tools to download and keep`, "Certificate of completion"]} />
                    <p className="border-t border-line pt-3.5 text-sm text-mute">Buying for a team? <a href="mailto:[CONTACT EMAIL]" className="font-semibold text-acc">Tell us how many seats</a></p>
                  </>
                )}
              </div>
            </aside>
          </div>
        </section>

        {soon ? null : (
          <div className="wrap">
            <div className="flex max-w-[800px] flex-col gap-12 pt-12">
              <section className="flex flex-col gap-5">
                <h2 className="text-2xl font-bold tracking-[-0.02em]">How each lesson works</h2>
                <div className="grid gap-3.5 sm:grid-cols-3">
                  {HOW.map((h) => (
                    <div key={h.title} className="flex flex-col gap-2.5 rounded-xl border border-line p-[18px]">
                      <span className="flex size-10 items-center justify-center rounded-[10px] bg-acc-tint text-acc"><Icon name={h.icon} size={20} /></span>
                      <span className="text-base font-bold">{h.title}</span><span className="text-sm leading-normal text-mute">{h.text}</span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="flex flex-col gap-3">
                <h2 className="text-2xl font-bold tracking-[-0.02em]">The tools you will keep</h2>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {course.lessons.map((l, i) => {
                    const tool = getTool(l.tool)!;
                    return (
                      <li key={l.slug} className="flex items-center gap-3 border-b border-line py-3">
                        <DocThumb size="sm" />
                        <span className="flex flex-col gap-0.5"><span className="text-[15px] font-semibold">{tool.title}</span><span className="text-xs text-mute">{tool.kind} · Lesson {i + 1}</span></span>
                      </li>
                    );
                  })}
                </ul>
              </section>
              <section className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold tracking-[-0.02em]">Course content</h2>
                {modulesOf(course).map((m) => (
                  <div key={m.name} className="overflow-hidden rounded-xl border border-line">
                    <div className="flex justify-between gap-3 bg-surf px-[18px] py-3.5 text-sm font-bold"><span>{m.name}</span><span className="font-medium text-mute">{m.lessons.length} lessons</span></div>
                    {m.lessons.map(({ lesson, n }) => (
                      <div key={lesson.slug} className="flex items-center gap-3.5 border-t border-line px-[18px] py-3.5">
                        <span className="w-6 text-[13px] font-semibold text-mute">{n}</span>
                        <span className="min-w-0 flex-1 text-[15px]">{lesson.title}</span>
                        <span className="whitespace-nowrap text-[13px] text-mute">{lesson.minutes} min</span>
                        <span className="flex w-[92px] justify-end">
                          {lesson.free ? <Link href={lessonHref(course.slug, lesson.slug)} className="text-[13px] font-semibold text-acc">Preview free</Link> : <><Icon name="lock" size={15} className="text-mute" /><span className="sr-only">Included with purchase</span></>}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </section>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
