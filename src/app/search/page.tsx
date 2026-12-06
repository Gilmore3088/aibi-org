import Link from "next/link";
import { Suspense } from "react";
import { Footer, TopBar } from "@/components/TopBar";
import { artFor, Thumb } from "@/components/ui";
import { search } from "@/lib/search";

async function Results({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const hits = search(q);
  return (
    <>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="max-w-[720px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">{q ? q : "Search"}</h1>
        <p className="text-[17px] text-mute">{!q ? "Type a task in the search box above." : hits.length === 0 ? "Nothing matched. Try a task, such as \"member letter\"." : `${hits.length} ${hits.length === 1 ? "result" : "results"}`}</p>
      </div>
      {hits.length > 0 ? (
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {hits.map((h) => (
            <li key={h.href + h.title}>
              <Link href={h.href} className="group flex flex-col gap-3.5 text-ink no-underline">
                <Thumb art={artFor(h.kind)} tag={h.type} />
                <span className="flex flex-col gap-1"><span className="text-[17px] font-semibold leading-snug tracking-[-0.015em] group-hover:text-acc">{h.title}</span><span className="line-clamp-1 text-sm text-mute">{h.detail}</span></span>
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
