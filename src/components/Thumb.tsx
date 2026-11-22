import type { Tool } from "@/content/schema";
import { Icon } from "./ui";

const TINTS = ["#e3efea", "#f3e7d6", "#e4e8f0", "#f1e3dd", "#e9e9dc"];
const LINES: [number, string][] = [[55, "bg-ink"], [90, "bg-soft"], [82, "bg-soft"], [70, "bg-soft"], [40, "bg-acc"], [88, "bg-soft"], [60, "bg-soft"]];

/** Designed cover used until real photography or video stills exist. */
export function Thumb({ title = "", tint = 0, duration, tag, video = false }: { title?: string; tint?: number; duration?: string; tag?: string; video?: boolean }) {
  return (
    <div aria-hidden="true" className="relative aspect-video overflow-hidden rounded-[10px]" style={{ background: TINTS[tint % TINTS.length] }}>
      {title ? <div className="absolute left-[7%] right-[46%] top-[36%] text-[21px] font-bold leading-[1.1] tracking-[-0.02em]">{title}</div> : null}
      <div className="absolute right-[7%] top-[14%] flex h-[110%] w-[34%] rotate-[4deg] flex-col gap-[7px] rounded-md bg-white px-[4%] pt-[12%] shadow-[0_10px_24px_rgb(25_27_23/0.16)]">
        {LINES.map(([w, c], i) => <span key={i} className={`block h-1 rounded-sm ${c}`} style={{ width: `${w}%` }} />)}
      </div>
      {tag ? <span className="absolute left-2 top-2 rounded bg-white px-2 py-1 text-[11px] font-bold uppercase tracking-[0.04em]">{tag}</span> : null}
      {video ? (
        <span className="absolute bottom-2.5 left-3 flex size-[34px] items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgb(25_27_23/0.18)]">
          <Icon name="play" size={16} solid />
        </span>
      ) : null}
      {duration ? <span className="absolute bottom-2 right-2 rounded bg-ink/90 px-1.5 py-0.5 text-xs font-semibold text-white">{duration}</span> : null}
    </div>
  );
}

export function DocThumb({ size = "md" }: { size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-11 w-[34px] p-1.5" : "h-[60px] w-12 p-2";
  return (
    <div aria-hidden="true" className={`flex shrink-0 flex-col gap-[5px] rounded-[5px] border border-soft bg-white shadow-[0_3px_10px_rgb(25_27_23/0.08)] ${box}`}>
      <span className="h-1 w-[70%] rounded-sm bg-ink" />
      <span className="h-[3px] rounded-sm bg-soft" />
      <span className="h-[3px] rounded-sm bg-soft" />
      <span className="h-[3px] w-[60%] rounded-sm bg-acc" />
      <span className="h-[3px] rounded-sm bg-soft" />
    </div>
  );
}

/** The credit brief template drawn as a document. */
export function BriefSheet() {
  const rows = ["Debt service coverage", "Leverage", "Liquidity"];
  return (
    <div className="rounded-[14px] bg-poster p-5 sm:p-7">
      <div className="flex flex-col gap-4 rounded-md bg-white px-6 py-7 shadow-sheet sm:px-8">
        <div className="flex justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.06em] text-mute"><span>Credit brief</span><span>Template</span></div>
        <div className="border-b-2 border-ink pb-3 text-xl font-bold tracking-[-0.015em]">[Borrower, de-identified]</div>
        <dl className="grid grid-cols-[96px_minmax(0,1fr)] gap-x-3.5 gap-y-2 text-sm leading-snug">
          <dt className="pt-0.5 font-mono text-xs text-mute">Purpose</dt><dd>[One sentence]</dd>
          <dt className="pt-0.5 font-mono text-xs text-mute">Repayment</dt><dd>[Primary and secondary source]</dd>
          <dt className="pt-0.5 font-mono text-xs text-mute">Open items</dt><dd>[What the package did not answer]</dd>
        </dl>
        <table className="w-full border-t border-line text-[13px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.05em] text-mute">
              <th className="pt-3 font-semibold">Ratio</th><th className="pt-3 font-semibold">Value</th><th className="pt-3 text-right font-semibold">Page</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r}><td className="pt-2">{r}</td><td className="pt-2">[Value]</td><td className="pt-2 text-right font-semibold text-acc">[p.]</td></tr>
            ))}
          </tbody>
        </table>
        <div className="border-t border-line pt-3 text-[13px] text-mute">Verified against source by: ________</div>
      </div>
    </div>
  );
}

/** Any tool drawn as a document, from its sections. */
export function ToolSheet({ tool }: { tool: Tool }) {
  if (tool.slug === "credit-brief") return <BriefSheet />;
  return (
    <div className="rounded-[14px] bg-poster p-5 sm:p-7">
      <div className="flex flex-col gap-4 rounded-md bg-white px-6 py-7 shadow-sheet sm:px-8">
        <div className="flex justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.06em] text-mute"><span>{tool.kind}</span><span>AI Banking Institute</span></div>
        <div className="border-b-2 border-ink pb-3 text-xl font-bold tracking-[-0.015em]">{tool.title}</div>
        {tool.sections.map((s) => (
          <div key={s.heading} className="flex flex-col gap-1.5">
            <div className="text-[13px] font-bold">{s.heading}</div>
            <ul className="flex flex-col gap-1 text-[13px] leading-snug text-body">
              {s.items.map((item) => <li key={item} className="border-l-2 border-line pl-2.5">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
