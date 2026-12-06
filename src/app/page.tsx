import Link from "next/link";
import { LessonCard } from "@/components/Cards";
import { Catalog } from "@/components/Catalog";
import { PlaybookForm } from "@/components/PlaybookForm";
import { Footer, TopBar } from "@/components/TopBar";
import { CourseCover, LessonCover, PlaybookCover, ToolCover } from "@/components/Cover";
import { Faq } from "@/components/Faq";
import { ButtonLink, Icon } from "@/components/ui";
import { courses, getCourse, getLesson, getTool, lessonHref, playbooks, register, totalMinutes } from "@/lib/content";

const STEPS = [
  { title: "See the mistake", text: "The request most people type first, and what goes wrong." },
  { title: "See it done right", text: "The same task done properly on a fictional bank document." },
  { title: "Write your own", text: "The coach scores your request against fixed criteria." },
  { title: "Keep the tool", text: "A template, checklist or prompt you can use the same day." },
];

const h2 = "text-[28px] font-bold tracking-[-0.025em]";

/** A still of the practice stage, built from a real lesson. */
function ProductShot() {
  const sample = getLesson("ai-foundations-for-bankers", "summarize-and-verify")!;
  const rubric = sample.lesson.body.practice.rubric;
  const steps = ["Task", "Wrong way", "Right way", "Practice", "Takeaway"];
  return (
    <div aria-hidden="true" className="w-full overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_rgb(0_0_0/0.14)] ring-1 ring-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="text-[13px] font-semibold">Lesson 3 · {sample.lesson.title}</span>
        <span className="hidden text-xs text-mute sm:block">{sample.lesson.minutes} min</span>
      </div>
      <div className="flex">
        <div className="flex min-w-0 flex-[1.6] flex-col gap-4 p-4 sm:p-5">
          <LessonCover lesson={sample.lesson} n={3} />
          <div className="grid grid-cols-5 gap-1.5">
            {steps.map((name, i) => (
              <span key={name} className="flex flex-col gap-1.5">
                <span className={`h-1 rounded-full ${i < 3 ? "bg-acc" : i === 3 ? "bg-ink" : "bg-line"}`} />
                <span className={`truncate text-[11px] ${i === 3 ? "font-semibold text-ink" : "text-mute"}`}>{name}</span>
              </span>
            ))}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 rounded-lg bg-rust-tint p-3"><span className="text-[11px] font-bold text-rust-deep">Wrong way</span><span className="font-mono text-[11px] leading-snug text-ink"><s>{sample.lesson.body.wrong.strike}</s> {sample.lesson.body.wrong.rest}</span></div>
            <div className="flex flex-col gap-1.5 rounded-lg bg-acc-tint p-3"><span className="text-[11px] font-bold text-acc-deep">You keep</span><span className="text-xs font-semibold leading-snug text-ink">One-page credit brief template, Word and PDF</span></div>
          </div>
        </div>
        <div className="hidden min-w-0 flex-1 flex-col gap-3 border-l border-line bg-surf p-4 sm:flex sm:p-5">
          <div className="text-[13px] font-semibold">Practice coach</div>
          <div className="self-end rounded-lg rounded-br-sm bg-ink px-3 py-2 text-xs leading-normal text-white">Summarize the de-identified package for a credit analyst.</div>
          <div className="flex flex-col gap-2.5 rounded-lg bg-white p-3 text-xs ring-1 ring-line">
            {rubric.map((c, i) => (
              <span key={c.id} className="flex items-start gap-2">
                <Icon name={i < 2 ? "check" : "x"} size={14} className={`mt-px shrink-0 ${i < 2 ? "text-acc" : "text-rust"}`} />
                <span className="flex flex-col gap-0.5"><span className="font-semibold">{c.title}</span>{i === 2 ? <span className="text-mute">{c.hint}</span> : null}</span>
              </span>
            ))}
          </div>
          <div className="text-xs font-medium text-body">2 of 3 criteria met. Revise and send again.</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const free = getCourse("your-first-hour-with-ai")!;
  const paid = getCourse("ai-foundations-for-bankers")!;
  const firstFree = lessonHref(free.slug, free.lessons[0].slug);
  const hours = Math.max(1, Math.round(totalMinutes(paid) / 60));
  return (
    <>
      <TopBar />
      <main>
        <div className="border-b border-line bg-band">
          <section className="wrap grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:py-16">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold text-acc-deep">For community banks and credit unions</p>
              <h1 className="max-w-[560px] text-balance text-[38px] font-bold leading-[1.08] tracking-[-0.035em] md:text-[50px]">Practical AI skills for banking work, one task at a time.</h1>
              <p className="max-w-[540px] text-pretty text-[18px] leading-relaxed text-body">Each lesson takes one real task, shows the mistake and the fix, scores your own attempt, and leaves you with a tool you can use that day.</p>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href={firstFree}>Start the free course</ButtonLink>
                <ButtonLink href={`/courses/${paid.slug}`} variant="secondary">See the full course</ButtonLink>
              </div>
              <ul className="flex flex-col gap-2 text-[15px] text-body">
                {["No technical background needed", "Fictional sample documents, never customer data", "Supervisory guidance named and linked to its source"].map((t) => <li key={t} className="flex items-center gap-2"><Icon name="check" size={16} className="text-acc" />{t}</li>)}
              </ul>
            </div>
            <ProductShot />
          </section>
        </div>

        <section aria-label="Guidance the lessons cite" className="border-b border-line">
          <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 py-4 text-[13px] text-mute">
            <span className="font-semibold text-ink">Lessons cite:</span>
            {register.map((r) => <span key={r.id}>{r.short || r.title}</span>)}
            <Link href="/sources" className="font-semibold text-acc no-underline hover:underline">All sources</Link>
          </div>
        </section>

        <section className="wrap flex flex-col gap-6 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1"><h2 className={h2}>Start with a free lesson</h2><p className="text-[15px] text-mute">Four lessons, four tools, a certificate. No payment details.</p></div>
            <Link href={`/courses/${free.slug}`} className="text-[15px] font-semibold text-acc no-underline hover:underline">See the free course</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {free.lessons.map((l, i) => <LessonCard key={l.slug} course={free} lesson={l} n={i + 1} />)}
          </div>
        </section>

        <section className="wrap pt-16">
          <div className="grid overflow-hidden rounded-xl border border-line bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="flex items-center bg-surf p-4 sm:p-6"><div className="w-full"><CourseCover course={paid} /></div></div>
            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mute">{paid.kind}</p>
              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em]">{paid.title}</h2>
              <p className="text-[15px] leading-relaxed text-body">{paid.summary}</p>
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {paid.lessons.slice(0, 6).map((l) => <li key={l.slug} className="flex items-start gap-2 text-sm leading-snug"><Icon name="check" size={15} className="mt-0.5 shrink-0 text-acc" />{l.title}</li>)}
              </ul>
              <p className="text-[13px] text-mute">{paid.level} · {paid.lessons.length} lessons · about {hours} hours · certificate</p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <ButtonLink href={`/courses/${paid.slug}`}>View course</ButtonLink>
                <span className="text-[20px] font-bold">{paid.price}</span>
              </div>
            </div>
          </div>
        </section>

        <Catalog courses={courses.filter((c) => c.status === "soon")} />

        <section className="wrap flex flex-col gap-6 pt-16">
          <div className="flex flex-col gap-1"><h2 className={h2}>How every lesson works</h2><p className="text-[15px] text-mute">Nine to fourteen minutes, start to finish.</p></div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3 rounded-xl border border-line p-5">
                <span className="flex size-8 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
                <span className="text-[17px] font-semibold">{s.title}</span>
                <span className="text-sm leading-relaxed text-body">{s.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap flex flex-col gap-6 pt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1"><h2 className={h2}>Leave every lesson with a working tool</h2><p className="text-[15px] text-mute">Templates, checklists and prompts, as Word and PDF.</p></div>
            <Link href={`/courses/${paid.slug}`} className="text-[15px] font-semibold text-acc no-underline hover:underline">See all {paid.lessons.length}</Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {paid.lessons.slice(0, 4).map((l) => {
              const tool = getTool(l.tool)!;
              return <li key={l.slug} className="flex flex-col gap-2.5"><ToolCover tool={tool} /><span className="text-[15px] font-semibold leading-snug">{tool.title}</span><span className="text-[13px] text-mute">{tool.kind}</span></li>;
            })}
          </ul>
        </section>

        <section id="playbooks" className="wrap pt-16">
          <div className="grid gap-8 rounded-xl bg-band p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
            <div className="flex flex-col gap-4">
              <h2 className={h2}>Three free playbooks</h2>
              <p className="text-[15px] leading-relaxed text-body">An acceptable-use policy template, a desk reference on what never to paste into an AI tool, and ten prompts for lenders. One email, all three files.</p>
              <PlaybookForm files={playbooks.map((p) => ({ slug: p.slug, title: p.title }))} />
            </div>
            <ul className="grid gap-4 sm:grid-cols-3">
              {playbooks.map((p) => <li key={p.slug} className="flex flex-col gap-2.5"><PlaybookCover playbook={p} /><span className="text-sm font-semibold leading-snug">{p.title}</span></li>)}
            </ul>
          </div>
        </section>

        <div id="faq" className="wrap pt-16"><Faq /></div>
      </main>
      <Footer />
    </>
  );
}
