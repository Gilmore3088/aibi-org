import type { Tool } from "@/content/schema";

export function DocThumb({ size = "md" }: { size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-11 w-[34px] p-1.5" : "h-[60px] w-12 p-2";
  return (
    <div aria-hidden="true" className={`flex shrink-0 flex-col gap-[5px] rounded-md bg-white shadow-[0_2px_8px_rgb(0_0_0/0.10)] ring-1 ring-line ${box}`}>
      <span className="h-1 w-[70%] rounded-sm bg-ink" />
      <span className="h-[3px] rounded-sm bg-soft" />
      <span className="h-[3px] rounded-sm bg-soft" />
      <span className="h-[3px] w-[60%] rounded-sm bg-acc" />
      <span className="h-[3px] rounded-sm bg-soft" />
    </div>
  );
}

function Sheet({ kind, title, children }: { kind: string; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[24px] bg-surf p-6 sm:p-10">
      <div className="mx-auto flex max-w-[520px] flex-col gap-4 rounded-xl bg-white px-6 py-8 shadow-sheet sm:px-9">
        <div className="text-xs font-medium text-mute">{kind}</div>
        <div className="border-b border-ink pb-4 text-[22px] font-semibold tracking-[-0.02em]">{title}</div>
        {children}
      </div>
    </div>
  );
}

/** The credit brief template drawn as a document. */
export function BriefSheet() {
  const rows = ["Debt service coverage", "Leverage", "Liquidity"];
  return (
    <Sheet kind="Template" title="One-page credit brief">
      <dl className="grid grid-cols-[96px_minmax(0,1fr)] gap-x-3.5 gap-y-2 text-sm leading-snug">
        <dt className="text-mute">Purpose</dt><dd>[One sentence]</dd>
        <dt className="text-mute">Repayment</dt><dd>[Primary and secondary source]</dd>
        <dt className="text-mute">Open items</dt><dd>[What the package did not answer]</dd>
      </dl>
      <table className="w-full border-t border-line text-sm">
        <thead>
          <tr className="text-left text-xs text-mute"><th className="pt-3 font-medium">Ratio</th><th className="pt-3 font-medium">Value</th><th className="pt-3 text-right font-medium">Page</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => <tr key={r}><td className="pt-2">{r}</td><td className="pt-2">[Value]</td><td className="pt-2 text-right font-semibold text-acc">[p.]</td></tr>)}
        </tbody>
      </table>
      <div className="border-t border-line pt-3 text-[13px] text-mute">Verified against source by: ________</div>
    </Sheet>
  );
}

/** Any tool drawn as a document, from its sections. */
export function ToolSheet({ tool, limit }: { tool: Tool; limit?: number }) {
  if (tool.slug === "credit-brief") return <BriefSheet />;
  const sections = limit ? tool.sections.slice(0, limit) : tool.sections;
  return (
    <Sheet kind={tool.kind} title={tool.title}>
      {sections.map((s) => (
        <div key={s.heading} className="flex flex-col gap-1.5">
          <div className="text-sm font-semibold">{s.heading}</div>
          <ul className="flex flex-col gap-1 text-[13px] leading-snug text-body">
            {(limit ? s.items.slice(0, 3) : s.items).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </Sheet>
  );
}
