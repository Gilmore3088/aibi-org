import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const PATHS = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  play: <path d="M8 5.5v13l11-6.5z" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  book: <><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z" /><path d="M5 17a3 3 0 013-3h11" /></>,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  award: <><circle cx="12" cy="9" r="5" /><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" /></>,
  back: <path d="M15 5l-7 7 7 7" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 18, solid = false, className = "" }: { name: IconName; size?: number; solid?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {PATHS[name]}
    </svg>
  );
}

const BASE = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[15px] font-semibold no-underline cursor-pointer";
const VARIANTS = {
  primary: "bg-acc text-white hover:bg-acc-deep",
  dark: "bg-ink text-white hover:bg-body",
  secondary: "border border-rule bg-white text-ink hover:bg-surf",
} as const;
type Variant = keyof typeof VARIANTS;

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`} />;
}

export function Button({ variant = "primary", className = "", type = "button", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} {...props} className={`${BASE} ${VARIANTS[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className}`} />;
}

export function Eyebrow({ children, tone = "mute" }: { children: ReactNode; tone?: "mute" | "acc" | "deep" }) {
  const color = { mute: "text-mute", acc: "text-acc", deep: "text-acc-deep" }[tone];
  return <div className={`text-xs font-bold uppercase tracking-[0.06em] ${color}`}>{children}</div>;
}

export function Tag({ children, tone = "acc" }: { children: ReactNode; tone?: "acc" | "rust" }) {
  const color = tone === "acc" ? "bg-acc-tint text-acc" : "bg-rust-tint text-rust-deep";
  return <span className={`inline-block rounded-md px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.05em] ${color}`}>{children}</span>;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="h-1.5 rounded-full bg-[#e0dccf]">
      <div className="h-1.5 rounded-full bg-acc" style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  );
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
        <h2 className="text-2xl font-bold tracking-[-0.025em]">{title}</h2>
        {sub ? <p className="text-[15px] text-mute">{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}
