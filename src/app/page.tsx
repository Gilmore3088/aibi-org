import Link from "next/link";
import { LessonCard } from "@/components/Cards";
import { Catalog } from "@/components/Catalog";
import { PlaybookForm } from "@/components/Interactive";
import { DocThumb } from "@/components/Thumb";
import { Footer, TopBar } from "@/components/TopBar";
import { Icon, SectionHead, Tag, type IconName } from "@/components/ui";
import { courses, getCourse, getLesson, lessonHref, playbooks, register } from "@/lib/content";

const TASKS = ["Draft a member letter", "Rewrite a procedure", "Check an AI answer", "Summarize a loan package"];
const HOW: { icon: IconName; title: string; text: string }[] = [
  { icon: "play", title: "Watch", text: "See one task done the wrong way, then the right way." },
  { icon: "chat", title: "Practice", text: "Try it on sample data with an AI coach scoring you." },
  { icon: "doc", title: "Keep the tool", text: "Leave with a template you can use the same day." },
];

function ProductShot() {
  const sample = getLesson("ai-foundations-for-bankers", "summarize-and-verify")!;
  const rubric = sample.lesson.body!.practice.rubric;
  return (
    <div aria-hidden="true" className="min-w-0 flex-[1.15_1_420px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_rgb(25_27_23/0.14)]">
      <div className="flex items-center gap-1.5 border-b border-line bg-surf px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#d9d5c8]" /><span className="size-2.5 rounded-full bg-[#d9d5c8]" /><span className="size-2.5 rounded-full bg-[#d9d5c8]" />
        <span className="ml-3 truncate text-xs text-mute">Lesson 3 · {sample.lesson.title}</span>
      </div>
      <div className="flex">
        <div className="flex min-w-0 flex-[1.5] flex-col gap-3 border-r border-line p-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-poster">
            <div className="absolute inset-x-[8%] top-[12%] flex flex-col gap-2 rounded-lg bg-white px-4 py-3.5 shadow-[0_8px_20px_rgb(25_27_23/0.12)]">
              <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-acc">The right way</span>
              <span className="font-mono text-[11.5px] leading-relaxed">Using only the <mark className="rounded-sm bg-acc-tint px-0.5">de-identified package</mark>, write a one-page brief with key ratios <mark className="rounded-sm bg-acc-tint px-0.5">and page references</mark>.</span>
            </div>
            <span className="absolute left-1/2 top-[70%] flex size-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white"><Icon name="play" size={22} solid /></span>
          </div>
          <div className="flex gap-2">{["bg-acc", "bg-acc", "bg-[#9fc4ba]", "bg-[#e0dccf]", "bg-[#e0dccf]"].map((c, i) => <span key={i} className={`h-1 flex-1 rounded-sm ${c}`} />)}</div>
          <div className="flex items-center gap-3 rounded-[10px] border border-line px-3 py-2.5">
            <Icon name="doc" size={22} className="text-acc" />
            <span className="flex min-w-0 flex-col"><span className="text-[10px] font-bold uppercase tracking-[0.05em] text-acc">Your takeaway</span><span className="text-[13px] font-bold">One-page credit brief template</span></span>
          </div>
        </div>
        <div className="hidden min-w-0 flex-1 flex-col gap-3 p-4 sm:flex">
          <div className="flex items-center gap-2"><span className="text-[13px] font-bold">Practice coach</span><span className="rounded bg-acc-tint px-1.5 py-0.5 text-[9px] font-bold text-acc">AI</span></div>
          <div className="max-w-[92%] self-end rounded-[10px_10px_3px_10px] bg-ink px-[11px] py-[9px] text-[11.5px] leading-normal text-white">Summarize the de-identified package for a credit analyst.</div>
          <div className="text-[11.5px]">Two of three criteria met.</div>
          <div className="flex flex-col gap-2 rounded-[10px] border border-line p-2.5 text-[11.5px] font-semibold">
            {rubric.map((c, i) => <span key={c.id} className="flex items-center gap-1.5"><Icon name={i < 2 ? "check" : "x"} size={13} className={i < 2 ? "text-acc" : "text-rust"} />{c.title}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const free = getCourse("your-first-hour-with-ai")!;
  const firstFree = lessonHref(free.slug, free.lessons[0].slug);
  return (
    <>
      <TopBar />
      <main>
        <section className="border-b border-line bg-surf">
          <div className="wrap flex flex-wrap items-center gap-14 pb-[72px] pt-16">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
              <div><Tag>For banks and credit unions</Tag></div>
              <h1 className="text-balance text-[40px] font-bold leading-[1.04] tracking-[-0.035em] md:text-[54px]">AI skills for the work bankers do every day.</h1>
              <p className="max-w-[480px] text-[19px] leading-normal text-body">Short video lessons with an AI coach beside you. Finish each one with a tool you can use at your desk the same day.</p>
              <form action="/search" role="search" aria-label="Find a lesson by task" className="flex flex-col gap-2.5 pt-1">
                <label htmlFor="task" className="text-sm font-bold">What do you want to do faster?</label>
                <div className="flex flex-wrap gap-2.5">
                  <div className="flex h-[52px] min-w-0 flex-[1_1_260px] items-center gap-2.5 rounded-[10px] border border-rule bg-white px-3.5 focus-within:border-acc">
                    <Icon name="search" size={18} className="text-mute" />
                    <input id="task" name="q" type="search" placeholder="Try: summarize a loan package" className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-mute" />
                  </div>
                  <button type="submit" className="h-[52px] cursor-pointer rounded-[10px] bg-acc px-[22px] text-base font-semibold text-white hover:bg-acc-deep">Find a lesson</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TASKS.map((t) => <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="flex min-h-11 items-center rounded-full border border-soft bg-white px-3 text-[13px] font-medium text-ink no-underline hover:bg-acc-tint">{t}</Link>)}
                </div>
              </form>
              <div><Link href={firstFree} className="text-[15px] font-semibold text-acc">Or start with the free course</Link></div>
            </div>
            <ProductShot />
          </div>
        </section>

        <section aria-label="How it works" className="border-b border-line">
          <div className="wrap flex flex-wrap gap-x-10 gap-y-6 py-7">
            {HOW.map((h, i) => (
              <div key={h.title} className="flex min-w-0 flex-[1_1_240px] items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-acc-tint text-acc"><Icon name={h.icon} size={20} /></span>
                <span className="flex flex-col gap-1"><span className="text-base font-bold tracking-[-0.01em]">{i + 1}. {h.title}</span><span className="text-sm leading-normal text-mute">{h.text}</span></span>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap flex flex-col gap-6 pt-12">
          <SectionHead title="Start with a free lesson" sub="Four lessons, no payment, four tools to keep." action={<Link href={`/courses/${free.slug}`} className="text-sm font-semibold text-acc">See the free course</Link>} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {free.lessons.map((l, i) => <LessonCard key={l.slug} course={free} lesson={l} tint={i} />)}
          </div>
        </section>

        <Catalog courses={courses.filter((c) => c.slug !== free.slug)} />

        <section id="playbooks" className="wrap flex flex-col gap-6 pt-16">
          <SectionHead title="Free playbooks" sub="Complete on their own. One email gets you all three." />
          <div className="grid gap-5 md:grid-cols-3">
            {playbooks.map((p) => (
              <div key={p.slug} className="flex items-center gap-4 rounded-[14px] border border-line bg-white p-[18px]">
                <DocThumb />
                <div className="flex min-w-0 flex-col gap-1"><span className="text-xs text-mute">{p.kind}</span><span className="text-base font-bold leading-snug tracking-[-0.01em]">{p.title}</span><span className="text-[13px] leading-snug text-mute">{p.summary}</span></div>
              </div>
            ))}
          </div>
          <PlaybookForm files={playbooks.map((p) => ({ slug: p.slug, title: p.title }))} />
        </section>

        <section className="wrap pt-16">
          <div className="flex flex-wrap items-start gap-x-14 gap-y-8 rounded-2xl border border-line bg-surf p-6 md:p-9">
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
              <Icon name="book" size={26} className="text-acc" />
              <h2 className="text-[26px] font-bold leading-tight tracking-[-0.025em]">Built on current regulatory guidance</h2>
              <p className="text-[15px] leading-relaxed text-body">Every regulatory statement in a lesson links to its source document and the date we last reviewed it.</p>
              <div><Link href="/sources" className="text-sm font-semibold text-acc">Open the source register</Link></div>
            </div>
            <ul className="flex min-w-0 flex-[1.4_1_420px] flex-col border-b border-line">
              {register.slice(0, 3).map((r) => (
                <li key={r.id} className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1.5 border-t border-line py-3.5">
                  <span className="text-[15px] font-semibold">{r.title}</span><span className="text-[13px] text-mute">{r.issuer} · {r.issued}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
