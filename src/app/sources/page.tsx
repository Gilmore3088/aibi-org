import { cacheLife } from "next/cache";
import { Footer, TopBar } from "@/components/TopBar";
import { Icon, Tag } from "@/components/ui";
import { register } from "@/lib/content";
import { reviewIsDue } from "@/lib/register-check";

export default async function SourcesPage() {
  "use cache";
  cacheLife("days");
  const today = new Date();
  return (
    <>
      <TopBar />
      <main className="wrap flex flex-col items-center gap-12 pt-14">
        <div className="flex flex-col items-center gap-4 text-center">
          <Icon name="book" size={28} className="text-acc" />
          <h1 className="max-w-[720px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">The guidance behind the lessons.</h1>
          <p className="max-w-[520px] text-[17px] text-mute">Educational material. Not legal or compliance advice.</p>
        </div>
        <ul className="grid w-full max-w-[880px] gap-4 sm:grid-cols-2">
          {register.map((r) => (
            <li key={r.id} className="flex flex-col gap-4 rounded-[24px] bg-surf p-7">
              <div className="flex flex-wrap gap-2"><Tag tone={r.status === "proposed" ? "rust" : "acc"}><span className="capitalize">{r.status}</span></Tag>{reviewIsDue(r, today) ? <Tag tone="rust">Review due</Tag> : null}</div>
              <h2 className="text-[19px] font-semibold leading-snug tracking-[-0.015em]">{r.url ? <a href={r.url} className="text-ink no-underline hover:text-acc">{r.title}</a> : r.title}</h2>
              <p className="text-[15px] text-body">{r.issuer} · {r.issued}</p>
              {r.note ? <p className="text-sm leading-normal text-mute">{r.note}</p> : null}
              <p className="mt-auto pt-2 text-[13px] text-mute">{r.lastReviewed ? `Checked on the agency site ${r.lastReviewed}` : "Not yet checked"}</p>
            </li>
          ))}
        </ul>
        <p className="max-w-[560px] text-center text-[13px] text-mute">Checked means the title, issuer, date and link were confirmed on the issuing agency&apos;s own website. It is not a legal review.</p>
      </main>
      <Footer />
    </>
  );
}
