import type { Lesson, LessonBody } from "@/content/schema";
import { narration } from "@/lib/narration";
import type { VideoSource } from "@/lib/video";
import { Icon, Tag } from "../ui";
import { MuxVideo } from "./MuxVideo";

function highlight(text: string, phrases: string[]) {
  if (phrases.length === 0) return text;
  const pattern = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return text.split(pattern).map((part, i) =>
    phrases.includes(part) ? <mark key={i} className="rounded-[3px] bg-acc-tint px-1 text-ink">{part}</mark> : part,
  );
}

/** The lesson video, or an honest placeholder when it is not recorded or not available to this viewer. */
export function VideoPlayer({ body, source, title }: { body: LessonBody; source: VideoSource; title: string }) {
  if (source.kind === "public" || source.kind === "signed") {
    return <MuxVideo playbackId={source.playbackId} token={source.kind === "signed" ? source.token : undefined} title={title} />;
  }
  return (
    <div className="relative aspect-video overflow-hidden rounded-[24px] bg-surf">
      <div aria-hidden="true" className="absolute inset-x-[9%] top-[12%] rounded-2xl bg-white px-[5%] py-[4%] shadow-[0_16px_48px_rgb(0_0_0/0.10)]">
        <div className="line-clamp-4 font-mono text-[12px] leading-relaxed md:text-[15px]">{highlight(body.right.prompt, body.right.highlights)}</div>
      </div>
      <p className="absolute inset-x-0 bottom-5 mx-auto w-fit max-w-[86%] rounded-full bg-white px-4 py-2 text-center text-[13px] font-medium text-ink shadow-[0_2px_10px_rgb(0_0_0/0.08)]">
        {source.kind === "none" ? "Video not recorded yet. The full lesson is written out below." : "This video could not be loaded. The full lesson is written out below."}
      </p>
    </div>
  );
}

/** The lesson in words: the recorded transcript when there is one, otherwise the script the video follows. */
export function Transcript({ lesson, open }: { lesson: Lesson; open: boolean }) {
  const recorded = lesson.body.video.transcript;
  return (
    <details open={open} className="group rounded-[24px] bg-surf px-6 py-1">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
        {recorded.length > 0 ? "Transcript" : "Read this lesson"}
        <Icon name="back" size={16} className="-rotate-90 text-mute transition-transform group-open:rotate-90" />
      </summary>
      <div className="flex max-w-[680px] flex-col gap-6 pb-6 pt-1 text-[15px] leading-relaxed text-body">
        {recorded.length > 0
          ? recorded.map((p, i) => <p key={i}>{p}</p>)
          : narration(lesson).map((section) => (
              <section key={section.heading} className="flex flex-col gap-2.5">
                <h3 className="text-[15px] font-semibold text-ink">{section.heading}</h3>
                {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
                {section.quote ? <blockquote className="rounded-2xl bg-white px-4 py-3 font-mono text-[13.5px] text-ink">{section.quote}</blockquote> : null}
                {section.points ? <ul className="flex list-disc flex-col gap-1 pl-5">{section.points.map((p) => <li key={p}>{p}</li>)}</ul> : null}
              </section>
            ))}
      </div>
    </details>
  );
}

function Panel({ tone, label, prompt, points }: { tone: "acc" | "rust"; label: string; prompt: React.ReactNode; points: string[] }) {
  return (
    <div className="flex flex-col gap-4 rounded-[24px] bg-surf p-6">
      <div><Tag tone={tone}>{label}</Tag></div>
      <div className="rounded-2xl bg-white px-4 py-3.5 font-mono text-[13.5px] leading-relaxed">{prompt}</div>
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
