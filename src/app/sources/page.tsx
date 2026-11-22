import { Footer, TopBar } from "@/components/TopBar";
import { register } from "@/lib/content";

export default function SourcesPage() {
  return (
    <>
      <TopBar />
      <main className="wrap flex w-full min-w-0 flex-col gap-6 pt-10">
        <div className="flex max-w-[680px] flex-col gap-2">
          <h1 className="text-[32px] font-bold tracking-[-0.03em]">Regulatory source register</h1>
          <p className="text-base leading-relaxed text-body">The guidance documents our lessons rely on. Each lesson lists the entries it cites. This is educational material, not legal or compliance advice.</p>
        </div>
        <div role="region" aria-label="Source register table" tabIndex={0} className="w-full min-w-0 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[720px] border-collapse text-[15px]">
            <thead>
              <tr className="bg-surf text-left text-xs uppercase tracking-[0.05em] text-mute">
                {["Document", "Issuer", "Issued", "Status", "Last reviewed"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {register.map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <th scope="row" className="px-4 py-4 text-left font-semibold">
                    {r.url ? <a href={r.url} className="text-acc">{r.title}</a> : r.title}
                    {r.note ? <span className="mt-1 block text-[13px] font-normal text-mute">{r.note}</span> : null}
                  </th>
                  <td className="px-4 py-4">{r.issuer}</td>
                  <td className="whitespace-nowrap px-4 py-4">{r.issued}</td>
                  <td className="px-4 py-4 capitalize">{r.status}</td>
                  <td className="px-4 py-4">{r.lastReviewed ?? "Not yet reviewed"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-[720px] text-[13px] text-mute">Last reviewed means the title, issuer, date and link were confirmed on the issuing agency&apos;s own website on that date. It is not a legal review of the document.</p>
      </main>
      <Footer />
    </>
  );
}
