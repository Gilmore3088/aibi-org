import Link from "next/link";
import { LessonCard } from "@/components/Cards";
import { Catalog } from "@/components/Catalog";
import { PlaybookForm } from "@/components/PlaybookForm";
import { Thumb } from "@/components/ui";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Icon, SectionHead, type IconName } from "@/components/ui";
import { courses, getCourse, getLesson, lessonHref, playbooks } from "@/lib/content";

const HOW: { icon: IconName; title: string; text: string }[] = [
  { icon: "play", title: "Watch", text: "The wrong way, then the right way." },
  { icon: "chat", title: "Practice", text: "An AI coach scores your attempt." },
  { icon: "doc", title: "Keep", text: "Leave with a tool you can use today." },
];

function ProductShot() {
  const sample = getLesson("ai-foundations-for-bankers", "summarize-and-verify")!;
  const rubric = sample.lesson.body.practice.rubric;
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[960px] overflow-hidden rounded-[24px] bg-white shadow-[0_40px_100px_rgb(0_0_0/0.16)] ring-1 ring-line">
      <div className="flex items-center gap-1.5 border-b border-line px-5 py-3.5">
        <span className="size-2.5 rounded-full bg-soft" /><span className="size-2.5 rounded-full bg-soft" /><span className="size-2.5 rounded-full bg-soft" />
      </div>
      <div className="flex">
        <div className="flex min-w-0 flex-[1.7] flex-col gap-4 p-5 sm:p-7">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[16px] bg-surf">
            <div className="absolute inset-x-[10%] top-[14%] rounded-xl bg-white px-5 py-4 font-mono text-[11px] leading-relaxed shadow-[0_8px_24px_rgb(0_0_0/0.08)] sm:text-[13px]">
              Using only the <mark className="rounded bg-acc-tint px-1">de-identified package</mark>, write a one-page brief with key ratios <mark className="rounded bg-acc-tint px-1">and page references</mark>.
            </div>
            <span className="mt-[22%] flex size-14 items-center justify-center rounded-full bg-ink text-white"><Icon name="play" size={22} solid /></span>
          </div>
          <div className="flex gap-1.5">{["bg-acc", "bg-acc", "bg-acc/40", "bg-line", "bg-line"].map((c, i) => <span key={i} className={`h-1 flex-1 rounded-full ${c}`} />)}</div>
        </div>
        <div className="hidden min-w-0 flex-1 flex-col gap-3 border-l border-line p-5 sm:flex sm:p-7">
          <div className="text-sm font-semibold">Practice coach</div>
          <div className="self-end rounded-[16px_16px_4px_16px] bg-ink px-3.5 py-2.5 text-xs leading-normal text-white">Summarize the de-identified package for a credit analyst.</div>
          <div className="flex flex-col gap-2.5 rounded-[16px] bg-surf p-3.5 text-xs font-medium">
            {rubric.map((c, i) => <span key={c.id} className="flex items-center gap-2"><Icon name={i < 2 ? "check" : "x"} size={14} className={i < 2 ? "text-acc" : "text-rust"} />{c.title}</span>)}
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
        <section className="wrap flex flex-col items-center gap-7 pb-6 pt-20 text-center md:pt-28">
          <h1 className="max-w-[820px] text-balance text-[44px] font-semibold leading-[1.04] tracking-[-0.04em] md:text-[72px]">AI skills for the work bankers do every day.</h1>
          <p className="max-w-[520px] text-pretty text-[19px] leading-normal text-mute md:text-[21px]">Twelve-minute lessons. An AI coach. A tool you keep every time.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={firstFree} className="min-h-[52px] px-7 text-[17px]">Start free</ButtonLink>
            <ButtonLink href="#courses" variant="secondary" className="min-h-[52px] px-7 text-[17px]">Browse courses</ButtonLink>
          </div>
        </section>
        <section className="wrap pb-8 pt-12"><ProductShot /></section>

        <section aria-label="How it works" className="wrap grid gap-4 pt-16 sm:grid-cols-3">
          {HOW.map((h) => (
            <div key={h.title} className="flex flex-col items-center gap-3 rounded-[24px] bg-surf px-6 py-10 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-white text-acc shadow-[0_2px_10px_rgb(0_0_0/0.06)]"><Icon name={h.icon} size={24} solid={h.icon === "play"} /></span>
              <span className="text-[22px] font-semibold tracking-[-0.02em]">{h.title}</span>
              <span className="text-[15px] text-mute">{h.text}</span>
            </div>
          ))}
        </section>

        <section className="wrap flex flex-col gap-8 pt-24">
          <SectionHead title="Start free" action={<Link href={`/courses/${free.slug}`} className="text-[15px] font-medium text-acc no-underline hover:underline">See all four</Link>} />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {free.lessons.map((l) => <LessonCard key={l.slug} course={free} lesson={l} />)}
          </div>
        </section>

        <Catalog courses={courses.filter((c) => c.slug !== free.slug)} />

        <section id="playbooks" className="wrap pt-24">
          <div className="flex flex-col items-center gap-8 rounded-[28px] bg-surf px-6 py-14 text-center md:px-12">
            <div className="flex flex-col gap-2"><h2 className="text-[28px] font-semibold tracking-[-0.03em] md:text-[36px]">Three free playbooks</h2><p className="text-[17px] text-mute">One email. All three files.</p></div>
            <ul className="grid w-full max-w-[860px] gap-4 sm:grid-cols-3">
              {playbooks.map((p, i) => (
                <li key={p.slug} className="flex flex-col gap-3 text-left">
                  <Thumb art={(["doc", "shield", "letter"] as const)[i % 3]} />
                  <span className="text-[15px] font-semibold leading-snug">{p.title}</span>
                </li>
              ))}
            </ul>
            <PlaybookForm files={playbooks.map((p) => ({ slug: p.slug, title: p.title }))} />
          </div>
        </section>

        <section className="wrap flex flex-col items-center gap-4 pt-24 text-center">
          <Icon name="book" size={28} className="text-acc" />
          <h2 className="max-w-[560px] text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">Built on current regulatory guidance.</h2>
          <Link href="/sources" className="text-[17px] font-medium text-acc no-underline hover:underline">See the sources</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
