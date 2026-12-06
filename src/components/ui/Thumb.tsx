import { Icon } from "./Icon";

/**
 * Cover art. Each cover is a soft field with one large line drawing, chosen by
 * what the learner makes. No text: the title sits under the cover.
 * Replace with photography or video stills when they exist.
 */
export type Art = "doc" | "checklist" | "letter" | "table" | "steps" | "shield" | "prompt" | "library" | "course";

const FIELD: Record<Art, string> = {
  doc: "var(--color-field-blue)",
  checklist: "var(--color-field-green)",
  letter: "var(--color-field-rose)",
  table: "var(--color-field-violet)",
  steps: "var(--color-field-sand)",
  shield: "var(--color-field-green)",
  prompt: "var(--color-field-blue)",
  library: "var(--color-field-sand)",
  course: "var(--color-field-gray)",
};

const KIND_ART: Record<string, Art> = {
  "Desk card": "shield",
  Template: "doc",
  Checklist: "checklist",
  "Prompt set": "letter",
  Workflow: "steps",
  Prompt: "prompt",
  Steps: "table",
  Library: "library",
};

export const artFor = (kind: string): Art => KIND_ART[kind] ?? "doc";

const INK = "var(--color-ink)";
const ACC = "var(--color-acc)";
const line = { fill: "none", stroke: INK, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const page = <rect x="62" y="16" width="76" height="98" rx="8" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" />;

const DRAWINGS: Record<Art, React.ReactNode> = {
  doc: <>{page}<path d="M76 38h34" {...line} /><path d="M76 56h48M76 70h48M76 84h30" {...line} stroke="var(--color-rule)" /><circle cx="118" cy="38" r="4" fill={ACC} /></>,
  checklist: <>{page}{[40, 62, 84].map((y) => <g key={y}><path d={`M76 ${y}l5 5 9-10`} {...line} stroke={ACC} /><path d={`M100 ${y}h24`} {...line} stroke="var(--color-rule)" /></g>)}</>,
  letter: <><rect x="48" y="30" width="104" height="70" rx="8" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" /><path d="M48 40l52 34 52-34" {...line} /><circle cx="140" cy="88" r="5" fill={ACC} /></>,
  table: <><rect x="48" y="26" width="104" height="78" rx="8" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" /><path d="M48 52h104M48 78h104M84 26v78M118 26v78" {...line} stroke="var(--color-rule)" /><rect x="88" y="56" width="26" height="18" rx="3" fill={ACC} /></>,
  steps: <>{[26, 54, 82].map((y, i) => <g key={y}><rect x={48 + i * 14} y={y} width="90" height="22" rx="11" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" /><circle cx={61 + i * 14} cy={y + 11} r="4" fill={i === 2 ? ACC : INK} /></g>)}</>,
  shield: <><path d="M100 14l38 14v30c0 26-16 44-38 54-22-10-38-28-38-54V28z" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /><path d="M84 62l12 12 22-24" {...line} stroke={ACC} strokeWidth="3.5" /></>,
  prompt: <><path d="M46 30a8 8 0 018-8h92a8 8 0 018 8v50a8 8 0 01-8 8H88l-22 18V88H54a8 8 0 01-8-8z" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /><path d="M64 44h44" {...line} /><path d="M64 62h72" {...line} stroke="var(--color-rule)" /><circle cx="130" cy="44" r="4" fill={ACC} /></>,
  library: <>{[0, 1, 2].map((i) => <rect key={i} x={56 + i * 12} y={22 + i * 12} width="64" height="72" rx="8" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" />)}<path d="M94 68h28M94 82h18" {...line} stroke="var(--color-rule)" /><circle cx="98" cy="56" r="4" fill={ACC} /></>,
  course: <><rect x="44" y="24" width="112" height="76" rx="10" fill="var(--color-white)" stroke={INK} strokeWidth="2.5" /><circle cx="100" cy="62" r="18" fill={ACC} /><path d="M94 53v18l15-9z" fill="var(--color-white)" /><path d="M60 112h80" {...line} stroke="var(--color-rule)" /></>,
};

export function Thumb({ art = "doc", duration, tag, label }: { art?: Art; duration?: string; tag?: string; label?: string }) {
  return (
    <div role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[18px]" style={{ background: FIELD[art] }}>
      <svg viewBox="0 0 200 128" className="h-[78%] w-auto" aria-hidden="true">{DRAWINGS[art]}</svg>
      {tag ? <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold">{tag}</span> : null}
      {duration ? <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white">{duration}</span> : null}
    </div>
  );
}

export function PlayBadge() {
  return <span className="flex size-12 items-center justify-center rounded-full bg-white/90 text-ink shadow-[0_4px_16px_rgb(0_0_0/0.16)]"><Icon name="play" size={20} solid /></span>;
}
