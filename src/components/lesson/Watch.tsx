import type { LessonBody } from "@/content/schema";
import { Icon, Tag } from "../ui";

function highlight(text: string, phrases: string[]) {
  if (phrases.length === 0) return text;
  const pattern = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return text.split(pattern).map((part, i) =>
    phrases.includes(part) ? <mark key={i} className="rounded-[3px] bg-acc-tint px-1 text-ink">{part}</mark> : part,
  );
}

export function VideoPlayer({ body }: { body: LessonBody }) {
  // BP-08 replaces this poster with the Mux player and signed playback.
  return (
    <div className="relative aspect-video overflow-hidden rounded-[14px] border border-line bg-poster">
      <div aria-hidden="true" className="absolute inset-x-[6%] bottom-[17%] top-[9%] flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_16px_40px_rgb(25_27_23/0.14)]">
        <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
          <span className="size-[9px] rounded-full bg-[#d9d5c8]" /><span className="size-[9px] rounded-full bg-[#d9d5c8]" /><span className="size-[9px] rounded-full bg-[#d9d5c8]" />
          <span className="ml-2.5 text-xs text-mute">Approved AI assistant</span>
        </div>
        <div className="flex flex-1 flex-col gap-3.5 px-[6%] py-[5%]">
          <div className="text-xs font-bold uppercase tracking-[0.06em] text-acc">The right way</div>
          <div className="font-mono text-[13px] leading-relaxed md:text-[15px]">{highlight(body.right.prompt, body.right.highlights)}</div>
        </div>
      </div>
      <button type="button" aria-label="Play lesson video (video not connected in this demo)" className="absolute left-1/2 top-[68%] flex size-[72px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ink text-white shadow-[0_10px_28px_rgb(25_27_23/0.3)]">
        <Icon name="play" size={28} solid />
      </button>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 bg-ink/90 px-4 py-2.5 text-[13px] text-white">
        <Icon name="play" size={16} solid />
        <span className="tabular-nums">0:00 / {body.video.duration}</span>
        <div className="h-1 flex-1 rounded-sm bg-white/30" />
        <span>Captions</span><span>1x</span>
      </div>
    </div>
  );
}

function Panel({ tone, label, prompt, points }: { tone: "acc" | "rust"; label: string; prompt: React.ReactNode; points: string[] }) {
  return (
    <div className="flex flex-col gap-3.5 rounded-xl border border-line p-5">
      <div><Tag tone={tone}>{label}</Tag></div>
      <div className="rounded-lg bg-surf px-4 py-3.5 font-mono text-[13.5px] leading-relaxed">{prompt}</div>
      <ul className="flex flex-col gap-2">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm leading-normal">
            <Icon name={tone === "acc" ? "check" : "x"} size={15} className={`mt-[3px] ${tone === "acc" ? "text-acc" : "text-rust"}`} />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Compare({ body }: { body: LessonBody }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Panel tone="rust" label="Wrong way" points={body.wrong.points} prompt={<><s className="decoration-rust">{body.wrong.strike}</s> {body.wrong.rest}</>} />
      <Panel tone="acc" label="Right way" points={body.right.points} prompt={body.right.prompt} />
    </div>
  );
}
