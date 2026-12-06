import type { Course, Lesson, Playbook, Tool } from "@/content/schema";
import { getTool } from "@/lib/content";
import { Icon } from "./ui";

/**
 * Covers show the real thing instead of a drawing: a lesson cover carries the
 * request the lesson teaches, a tool cover carries the tool's own first page.
 * The text inside is decorative (the card title sits beside it), so covers are
 * hidden from screen readers. Sizes use container units so a cover reads the
 * same at 160px wide as at 800px.
 */

type Hue = "forest" | "navy" | "plum" | "slate" | "umber" | "teal";

const BG: Record<Hue, string> = {
  forest: "bg-deep-forest",
  navy: "bg-deep-navy",
  plum: "bg-deep-plum",
  slate: "bg-deep-slate",
  umber: "bg-deep-umber",
  teal: "bg-deep-teal",
};

const KIND_HUE: Record<string, Hue> = {
  "Desk card": "forest",
  Template: "navy",
  Checklist: "teal",
  "Prompt set": "plum",
  Workflow: "umber",
  Prompt: "navy",
  Steps: "slate",
  Library: "forest",
  Policy: "slate",
};
const hueFor = (kind: string): Hue => KIND_HUE[kind] ?? "navy";

function Frame({ hue, children, dim }: { hue: Hue; children: React.ReactNode; dim?: boolean }) {
  return (
    <div aria-hidden="true" className={`@container relative aspect-video w-full overflow-hidden rounded-lg ${dim ? "bg-deep-slate grayscale" : BG[hue]}`}>
      {children}
    </div>
  );
}

const label = "text-[3.1cqw] font-semibold uppercase tracking-[0.08em] text-white/70";
const chip = "rounded bg-black/55 px-[1.8cqw] py-[0.8cqw] text-[3.3cqw] font-semibold text-white";

/** Marks the phrases a lesson teaches inside its request. */
function marked(text: string, phrases: string[]) {
  if (phrases.length === 0) return text;
  const parts = text.split(new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`));
  return parts.map((part, i) => (phrases.includes(part) ? <mark key={i} className="rounded-[0.6cqw] bg-acc-tint px-[0.5cqw] text-ink">{part}</mark> : part));
}

export function LessonCover({ lesson, n, badge }: { lesson: Lesson; n?: number; badge?: string }) {
  const tool = getTool(lesson.tool);
  return (
    <Frame hue={hueFor(tool?.kind ?? "")}>
      <div className="absolute inset-x-[6%] top-[9%] flex items-center justify-between">
        <span className={label}>{n ? `Lesson ${n}` : "Lesson"}</span>
        {badge ? <span className="rounded bg-white px-[1.8cqw] py-[0.6cqw] text-[3cqw] font-bold text-ink">{badge}</span> : null}
      </div>
      <div className="absolute inset-x-[6%] top-[25%] rounded-[1.6cqw] bg-white px-[4%] py-[3.4%] shadow-[0_1.5cqw_5cqw_rgb(0_0_0/0.28)]">
        <div className="line-clamp-3 font-mono text-[3.7cqw] leading-[1.5] text-ink">{marked(lesson.body.right.prompt, lesson.body.right.highlights)}</div>
      </div>
      <div className="absolute inset-x-[6%] bottom-[8%] flex items-center justify-between">
        <span className={chip}>{lesson.minutes} min</span>
        <span className="flex size-[11cqw] items-center justify-center rounded-full bg-white text-ink"><Icon name="play" size={14} solid className="size-[4.4cqw]" /></span>
      </div>
    </Frame>
  );
}

/** A small page showing the first real lines of a document. */
function Page({ kind, title, lines, className = "" }: { kind: string; title: string; lines: string[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-[1.5cqw] rounded-t-[1.4cqw] bg-white px-[3.4cqw] pt-[3.4cqw] shadow-[0_1.5cqw_5cqw_rgb(0_0_0/0.3)] ${className}`}>
      <span className="text-[2.2cqw] font-semibold uppercase tracking-[0.06em] text-mute">{kind}</span>
      <span className="border-b border-ink pb-[1.4cqw] text-[3.3cqw] font-bold leading-[1.15] text-ink">{title}</span>
      {lines.map((text, i) => (
        <span key={i} className="flex items-start gap-[1.2cqw] text-[2.3cqw] leading-[1.35] text-body">
          <span className="mt-[0.5cqw] size-[1.8cqw] shrink-0 rounded-[0.4cqw] border border-soft" />
          <span className="line-clamp-2">{text}</span>
        </span>
      ))}
    </div>
  );
}

const toolLines = (tool: Tool) => (tool.sections.length > 0 ? tool.sections.flatMap((s) => [s.heading, ...s.items]).slice(0, 6) : tool.checks.slice(0, 6));

export function ToolCover({ tool, locked }: { tool: Tool; locked?: boolean }) {
  return (
    <Frame hue={hueFor(tool.kind)} dim={locked}>
      <div className="absolute left-[6%] top-[10%] flex w-[36%] flex-col gap-[2.2cqw]">
        <span className={label}>{tool.kind}</span>
        <span className="flex items-center gap-[1.4cqw] text-[3cqw] font-medium text-white/80"><Icon name="download" size={12} className="size-[3.4cqw]" />Word and PDF</span>
      </div>
      <Page kind={tool.kind} title={tool.title} lines={toolLines(tool)} className="absolute bottom-0 right-[6%] top-[10%] w-[50%]" />
      {locked ? <span className="absolute bottom-[10%] left-[6%] flex size-[10cqw] items-center justify-center rounded-full bg-white text-ink"><Icon name="lock" size={14} className="size-[4.6cqw]" /></span> : null}
    </Frame>
  );
}

export function PlaybookCover({ playbook }: { playbook: Playbook }) {
  const lines = playbook.sections.flatMap((s) => [s.heading, ...s.items]).slice(0, 6);
  return (
    <Frame hue={hueFor(playbook.kind)}>
      <div className="absolute left-[6%] top-[10%] flex w-[36%] flex-col gap-[2.2cqw]">
        <span className={label}>Free playbook</span>
        <span className="flex items-center gap-[1.4cqw] text-[3cqw] font-medium text-white/80"><Icon name="download" size={12} className="size-[3.4cqw]" />Word and PDF</span>
      </div>
      <Page kind={playbook.kind} title={playbook.title} lines={lines} className="absolute bottom-0 right-[6%] top-[10%] w-[50%]" />
    </Frame>
  );
}

const COURSE_HUE: Record<string, Hue> = {
  "ai-foundations-for-bankers": "forest",
  "your-first-hour-with-ai": "navy",
  "ai-for-lenders": "slate",
  "ai-for-compliance": "plum",
  "ai-for-operations": "umber",
};

export function CourseCover({ course, badge }: { course: Course; badge?: string }) {
  const tools = course.lessons.map((l) => getTool(l.tool)).filter((t): t is Tool => Boolean(t));
  const [a, b] = [tools[2] ?? tools[0], tools[0]];
  return (
    <Frame hue={COURSE_HUE[course.slug] ?? "navy"}>
      <div className="absolute left-[6%] top-[10%] flex w-[42%] flex-col gap-[2cqw]">
        <span className={label}>{course.status === "soon" ? "Coming soon" : course.kind}</span>
        <span className="text-[5.2cqw] font-bold leading-[1.1] tracking-[-0.02em] text-white">{course.title}</span>
        {course.lessons.length > 0 ? <span className="text-[3cqw] font-medium text-white/75">{course.lessons.length} lessons · {course.lessons.length} tools</span> : <span className="text-[3cqw] font-medium text-white/75">{course.blurb}</span>}
      </div>
      {a && b ? (
        <>
          <Page kind={b.kind} title={b.title} lines={toolLines(b).slice(0, 3)} className="absolute bottom-0 right-[18%] top-[26%] w-[30%] opacity-90" />
          <Page kind={a.kind} title={a.title} lines={toolLines(a).slice(0, 4)} className="absolute bottom-0 right-[5%] top-[12%] w-[32%]" />
        </>
      ) : null}
      {badge ? <span className="absolute bottom-[8%] left-[6%] rounded bg-white px-[1.8cqw] py-[0.6cqw] text-[3cqw] font-bold text-ink">{badge}</span> : null}
    </Frame>
  );
}
