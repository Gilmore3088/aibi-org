import Link from "next/link";
import { Suspense } from "react";
import { Footer, TopBar } from "@/components/TopBar";
import { LessonCover, PlaybookCover, ToolCover } from "@/components/Cover";
import { getLesson, getTool, playbooks } from "@/lib/content";
import type { SearchHit } from "@/lib/search";
import { search } from "@/lib/search";

function HitCover({ hit }: { hit: SearchHit }) {
  const lesson = hit.ref.course && hit.ref.lesson ? getLesson(hit.ref.course, hit.ref.lesson) : undefined;
  if (lesson) return <LessonCover lesson={lesson.lesson} n={lesson.index + 1} />;
  const tool = hit.ref.tool ? getTool(hit.ref.tool) : undefined;
  if (tool) return <ToolCover tool={tool} />;
  const playbook = playbooks.find((p) => p.slug === hit.ref.playbook);
  return playbook ? <PlaybookCover playbook={playbook} /> : null;
}

async function Results({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const hits = search(q);
  return (
    <>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="max-w-[720px] text-balance text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{q ? q : "Search"}</h1>
        <p className="text-[17px] text-mute">{!q ? "Type a task in the search box above." : hits.length === 0 ? "Nothing matched. Try a task, such as \"member letter\"." : `${hits.length} ${hits.length === 1 ? "result" : "results"}`}</p>
      </div>
      {hits.length > 0 ? (
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {hits.map((h) => (
            <li key={h.href + h.title}>
              <Link href={h.href} className="group flex h-full flex-col gap-3 text-ink no-underline">
                <HitCover hit={h} />
                <span className="flex flex-col gap-1"><span className="text-[13px] font-semibold uppercase tracking-[0.05em] text-mute">{h.type}</span><span className="text-[16px] font-semibold leading-snug group-hover:text-acc">{h.title}</span><span className="line-clamp-2 text-sm text-mute">{h.detail}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <>
      <TopBar />
      <main className="wrap flex flex-col gap-12 pt-14">
        <Suspense fallback={<p className="text-center text-mute">Searching</p>}>
          <Results searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
