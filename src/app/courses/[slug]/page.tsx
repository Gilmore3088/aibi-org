import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseCover, ToolCover } from "@/components/Cover";
import { Faq } from "@/components/Faq";
import { LockedNotice } from "@/components/LockedNotice";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Icon, type IconName } from "@/components/ui";
import { courses, getCourse, getTool, lessonHref, modulesOf, register, totalMinutes } from "@/lib/content";

export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

const STEPS = [
  { title: "See the mistake", text: "The request most people type first, and exactly what goes wrong with it." },
  { title: "See it done right", text: "The same task done properly on a realistic, fictional document." },
  { title: "Write your own", text: "You write the request. The coach scores it against fixed criteria until every one is met." },
  { title: "Keep the tool", text: "A template, checklist or prompt to download and use the same day." },
];

const h2 = "text-[26px] font-bold tracking-[-0.02em]";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const soon = course.status === "soon";
  const free = course.price === "Free";
  const count = course.lessons.length;
  const first = course.lessons[0];
  const hours = Math.max(1, Math.round(totalMinutes(course) / 60));
  const time = `About ${hours} ${hours === 1 ? "hour" : "hours"}`;
  const sources = register.filter((r) => course.lessons.some((l) => l.body.sources.includes(r.id)));
  const includes: [IconName, string][] = [
    ["play", `${count} short lessons, ${time.toLowerCase()} in total`],
    ["chat", `${count} practice exercises scored by the coach`],
    ["download", `${count} tools to keep, as Word and PDF`],
    ["award", "Certificate with an ID anyone can verify"],
    ["doc", "Fictional sample documents, no customer data"],
  ];
  const stats = [
    [`${count} lessons`, "One banking task each"],
    [`${course.level} level`, "No technical background needed"],
    [time, "At your own pace, phone or computer"],
    ["Certificate", "Issued when every practice is passed"],
  ];
  const cta = soon ? (
    <ButtonLink href="/#playbooks" className="w-full">Get the free playbooks</ButtonLink>
  ) : free ? (
    <ButtonLink href={lessonHref(course.slug, first.slug)} className="w-full">Start free</ButtonLink>
  ) : (
    <ButtonLink href={`/join?course=${course.slug}`} className="w-full">Buy for {course.price}</ButtonLink>
  );

  return (
    <>
      <TopBar />
      <main>
        <div className="border-b border-line bg-band">
          <div className="wrap grid gap-x-12 py-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:py-12">
            <div className="flex flex-col gap-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-mute">
                <Link href="/#courses" className="text-acc no-underline hover:underline">Courses</Link>
                <Icon name="back" size={12} className="rotate-180" />
                <span>{soon ? "Coming soon" : course.kind}</span>
              </nav>
              <Suspense><LockedNotice /></Suspense>
              <div className="flex items-center gap-2 text-sm font-semibold"><span aria-hidden="true" className="flex size-6 items-center justify-center rounded-md bg-acc text-[11px] font-bold text-white">Ai</span>AI Banking Institute</div>
              <h1 className="max-w-[680px] text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[44px]">{course.title}</h1>
              <p className="max-w-[640px] text-pretty text-[18px] leading-relaxed text-body">{course.summary}</p>
              {course.audience ? <p className="max-w-[640px] text-[15px] leading-relaxed text-mute"><span className="font-semibold text-ink">For: </span>{course.audience}</p> : null}
              {soon ? (
                <p className="text-[15px] font-semibold text-acc-deep">This course is being written. The free playbooks are available now.</p>
              ) : null}
              {soon ? null : (
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-body">
                  {["Self-paced", "Certificate included", sources.length > 0 ? "Cites current supervisory guidance" : "Practical, task by task"].map((t) => <li key={t} className="flex items-center gap-1.5"><Icon name="check" size={15} className="text-acc" />{t}</li>)}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="wrap grid gap-x-12 gap-y-10 pt-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <aside aria-label="Enroll" className="lg:order-2 lg:-mt-[300px]">
            <div className="flex flex-col gap-5 rounded-xl border border-line bg-white p-3 shadow-[0_12px_40px_rgb(0_0_0/0.10)] lg:sticky lg:top-6">
              <CourseCover course={course} />
              <div className="flex flex-col gap-4 px-3 pb-4">
                {soon ? <span className="text-[22px] font-bold">Coming soon</span> : <span className="text-[30px] font-bold leading-none tracking-[-0.02em]">{course.price}{free ? null : <span className="pl-2 text-sm font-medium text-mute">one payment</span>}</span>}
                {cta}
                {soon || free ? null : <ButtonLink href={lessonHref(course.slug, first.slug)} variant="secondary" className="w-full"><Icon name="play" size={14} solid />Preview lesson 1 free</ButtonLink>}
                {soon ? null : (
                  <div className="flex flex-col gap-3 border-t border-line pt-4">
                    <span className="text-sm font-semibold">This course includes</span>
                    <ul className="flex flex-col gap-2.5">
                      {includes.map(([icon, text]) => <li key={text} className="flex items-start gap-2.5 text-sm leading-snug text-body"><Icon name={icon} size={16} solid={icon === "play"} className="mt-0.5 shrink-0 text-ink" />{text}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </aside>

          <div className="flex min-w-0 flex-col gap-14 lg:order-1">
            {soon ? null : (
              <>
                <dl className="grid divide-line rounded-xl border border-line bg-white max-sm:divide-y sm:grid-cols-4 sm:divide-x">
                  {stats.map(([value, note]) => (
                    <div key={value} className="flex flex-col gap-1 px-5 py-4"><dt className="order-2 text-[13px] leading-snug text-mute">{note}</dt><dd className="order-1 text-[17px] font-bold tracking-[-0.01em]">{value}</dd></div>
                  ))}
                </dl>

                <section className="flex flex-col gap-5">
                  <h2 className={h2}>What you will be able to do</h2>
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {course.lessons.map((l) => <li key={l.slug} className="flex items-start gap-2.5 text-[15px] leading-snug"><Icon name="check" size={17} className="mt-0.5 shrink-0 text-acc" />{l.title}</li>)}
                  </ul>
                </section>

                {course.skills.length > 0 ? (
                  <section className="flex flex-col gap-4">
                    <h2 className={h2}>Skills you will gain</h2>
                    <ul className="flex flex-wrap gap-2">{course.skills.map((s) => <li key={s} className="rounded-md bg-surf px-3 py-1.5 text-sm font-medium">{s}</li>)}</ul>
                  </section>
                ) : null}

                <section className="flex flex-col gap-5">
                  <h2 className={h2}>How every lesson works</h2>
                  <ol className="grid gap-4 sm:grid-cols-2">
                    {STEPS.map((s, i) => (
                      <li key={s.title} className="flex gap-4 rounded-xl border border-line p-5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
                        <span className="flex flex-col gap-1"><span className="text-[16px] font-semibold">{s.title}</span><span className="text-sm leading-relaxed text-body">{s.text}</span></span>
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1"><h2 className={h2}>There are {count} lessons in this course</h2><p className="text-[15px] text-mute">{time} in total. Each lesson has a video, a scored practice and a tool.</p></div>
                  <div className="flex flex-col gap-3">
                    {modulesOf(course).map((m, mi) => (
                      <details key={m.name} open={mi === 0} className="group rounded-xl border border-line bg-white">
                        <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
                          <span className="flex flex-col gap-0.5"><span className="text-[17px] font-semibold">{m.name}</span><span className="text-[13px] text-mute">{m.lessons.length} {m.lessons.length === 1 ? "lesson" : "lessons"} · {m.lessons.reduce((n, x) => n + x.lesson.minutes, 0)} min</span></span>
                          <Icon name="back" size={16} className="shrink-0 -rotate-90 text-mute group-open:rotate-90" />
                        </summary>
                        <ol className="border-t border-line">
                          {m.lessons.map(({ lesson, n }) => {
                            const tool = getTool(lesson.tool);
                            return (
                              <li key={lesson.slug} className="flex gap-4 border-b border-line px-5 py-4 last:border-b-0">
                                <span className="w-6 pt-0.5 text-sm font-semibold text-mute">{n}</span>
                                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                                  <span className="text-[16px] font-semibold leading-snug">{lesson.title}</span>
                                  <span className="text-sm leading-relaxed text-body">{lesson.body.summary}</span>
                                  <span className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-[13px] text-mute">
                                    <span>{lesson.minutes} min</span>
                                    {tool ? <span className="flex items-center gap-1.5"><Icon name="doc" size={13} />You keep: {tool.title}</span> : null}
                                  </span>
                                </span>
                                <span className="flex w-[76px] shrink-0 justify-end pt-0.5">
                                  {lesson.free ? <Link href={lessonHref(course.slug, lesson.slug)} className="text-sm font-semibold text-acc no-underline hover:underline">Preview</Link> : <><Icon name="lock" size={15} className="text-rule" /><span className="sr-only">Included with purchase</span></>}
                                </span>
                              </li>
                            );
                          })}
                        </ol>
                      </details>
                    ))}
                  </div>
                </section>

                <section className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1"><h2 className={h2}>{count} tools you keep</h2><p className="text-[15px] text-mute">One from each lesson, yours to download as Word and PDF.</p></div>
                  <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {course.lessons.map((l) => {
                      const tool = getTool(l.tool)!;
                      return <li key={l.slug} className="flex flex-col gap-2.5"><ToolCover tool={tool} /><span className="text-sm font-semibold leading-snug">{tool.title}</span></li>;
                    })}
                  </ul>
                </section>

                {sources.length > 0 ? (
                  <section className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1"><h2 className={h2}>Built on current guidance</h2><p className="text-[15px] text-mute">Where a lesson refers to supervisory guidance, it names the document. Each was checked on the issuing agency&apos;s own website.</p></div>
                    <ul className="divide-y divide-line rounded-xl border border-line">
                      {sources.map((r) => (
                        <li key={r.id} className="flex flex-col gap-1 px-5 py-4">
                          <span className="text-[15px] font-semibold leading-snug">{r.title}</span>
                          <span className="text-[13px] text-mute">{r.issuer} · {r.issued} · <span className="capitalize">{r.status}</span></span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/sources" className="text-[15px] font-semibold text-acc no-underline hover:underline">See the full source register</Link>
                  </section>
                ) : null}
              </>
            )}

            <Faq />

            {soon || free ? null : (
              <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surf px-6 py-6">
                <div className="flex flex-col gap-1"><h2 className="text-[20px] font-bold tracking-[-0.02em]">Buying for a team?</h2><p className="text-sm text-body">Tell us how many seats you need.</p></div>
                <a href="mailto:[CONTACT EMAIL]" className="text-[15px] font-semibold text-acc no-underline hover:underline">Tell us how many seats</a>
              </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
