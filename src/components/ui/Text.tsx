import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function Eyebrow({ children, tone = "mute" }: { children: ReactNode; tone?: "mute" | "acc" | "deep" }) {
  const color = { mute: "text-mute", acc: "text-acc", deep: "text-acc-deep" }[tone];
  return <div className={`text-xs font-bold uppercase tracking-[0.06em] ${color}`}>{children}</div>;
}

export function Tag({ children, tone = "acc" }: { children: ReactNode; tone?: "acc" | "rust" }) {
  const color = tone === "acc" ? "bg-acc-tint text-acc" : "bg-rust-tint text-rust-deep";
  return <span className={`inline-block rounded-full px-3 py-1.5 text-xs font-semibold ${color}`}>{children}</span>;
}

export function TickList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug">
          <Icon name="check" size={16} className="mt-0.5 text-acc" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SectionHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">{title}</h2>
        {sub ? <p className="text-[17px] text-mute">{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}
