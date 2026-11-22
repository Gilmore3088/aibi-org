import Link from "next/link";
import { Suspense } from "react";
import { Footer, TopBar } from "@/components/TopBar";
import { search } from "@/lib/search";

async function Results({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const hits = search(q);
  return (
    <>
      <h1 className="text-[32px] font-bold tracking-[-0.03em]">{q ? `Results for "${q}"` : "Search"}</h1>
      {hits.length === 0 ? (
        <p className="text-base text-body">{q ? "Nothing matched. Try a task, such as \"summarize a loan package\" or \"member letter\"." : "Enter a task in the search box above."}</p>
      ) : (
        <ul className="flex flex-col border-b border-line">
          {hits.map((h) => (
            <li key={h.href + h.title} className="border-t border-line">
              <Link href={h.href} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4 text-ink no-underline hover:text-acc">
                <span className="w-[76px] text-xs font-bold uppercase tracking-[0.05em] text-mute">{h.type}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-[17px] font-semibold">{h.title}</span><span className="text-sm text-mute">{h.detail}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <>
      <TopBar />
      <main className="wrap flex max-w-[860px] flex-col gap-6 pt-10">
        <Suspense fallback={<p className="text-mute">Searching</p>}>
          <Results searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
