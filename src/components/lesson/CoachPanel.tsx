"use client";

import Link from "next/link";
import { useId, useState, useTransition } from "react";
import type { CoachReply } from "@/lib/coach/handle";
import type { LessonBody } from "@/content/schema";
import type { CriterionResult } from "@/lib/coach-demo";
import { Icon } from "../ui";

type Message =
  | { from: "learner"; text: string }
  | { from: "coach"; text: string; results?: CriterionResult[] };

function Results({ results }: { results: CriterionResult[] }) {
  const passed = results.every((r) => r.met);
  return (
    <div className={`flex flex-col gap-3 rounded-[20px] p-4 ${passed ? "bg-acc-tint" : "bg-surf"}`}>
      {passed ? (
        <div className="flex items-center gap-2.5 text-[15px] font-bold text-acc-deep">
          <span className="flex size-6 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={14} /></span>
          Practice passed: {results.length} of {results.length}
        </div>
      ) : null}
      {results.map((r) => (
        <div key={r.id} className="flex items-start gap-2.5">
          <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${r.met ? "bg-acc-tint text-acc" : "bg-rust-tint text-rust"} ${passed ? "bg-white" : ""}`}><Icon name={r.met ? "check" : "x"} size={12} /></span>
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold">{r.title}</span>
            {r.note ? <span className="text-[13px] leading-snug text-mute">{r.note}</span> : null}
          </span>
        </div>
      ))}
    </div>
  );
}

const PROBLEMS: Record<string, string> = {
  "sign-in": "Sign in to practice. Your attempt was not scored.",
  locked: "This lesson is part of a course you do not have yet.",
  "too-long": "That is longer than 4,000 characters. Shorten it and send it again.",
  limit: "You have reached today's limit for coach scoring. It resets tomorrow.",
  empty: "Write your request first.",
  "not-found": "The coach could not be reached. Check your connection and try again.",
};

export function CoachPanel({ body, mode, course, lesson, takeawayHref, practiceHref }: { body: LessonBody; mode: "ask" | "practice" | "review"; course: string; lesson: string; takeawayHref: string; practiceHref: string }) {
  const inputId = useId();
  const [pending, startTransition] = useTransition();
  const [scorer, setScorer] = useState<"ai" | "keyword">("keyword");
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState(mode === "practice" ? body.practice.example : "");
  const [passed, setPassed] = useState(false);
  const attempts = messages.filter((m) => m.from === "coach" && m.results).length;

  async function ask(kind: "attempt" | "question", text: string): Promise<CoachReply> {
    try {
      const response = await fetch("/api/coach", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ course, lesson, kind, text }) });
      return (await response.json()) as CoachReply;
    } catch {
      return { ok: false, error: "not-found" };
    }
  }

  function send(text: string, as?: "question") {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    const kind = as ?? (mode === "practice" ? "attempt" : "question");
    const say = (reply: Message) => setMessages((all) => [...all, { from: "learner", text: trimmed }, reply]);
    // Scoring and answering happen on the server, which also stores attempts for a signed-in learner.
    startTransition(async () => {
      const reply = await ask(kind, trimmed);
      if (!reply.ok) {
        say({ from: "coach", text: (kind === "question" && reply.error === "too-long" ? "Keep questions under 500 characters." : PROBLEMS[reply.error]) ?? "Something went wrong. Try again." });
        return;
      }
      if (reply.kind === "question") {
        say({ from: "coach", text: reply.answer });
        if (kind === "question" && !as) setDraft("");
        return;
      }
      const met = reply.results.filter((r) => r.met).length;
      setScorer(reply.scorer);
      if (reply.passed) setPassed(true);
      say({ from: "coach", results: reply.results, text: reply.passed ? "Every criterion is met. Your tool is ready." : `${met} of ${reply.results.length} criteria met. Revise your request and send it again.` });
      setDraft("");
    });
  }

  const status = mode === "ask" ? "Unlocks at step 4" : mode === "review" ? "Lesson complete" : attempts ? `Attempt ${attempts}` : "Step 4 of 5";
  return (
    <aside aria-label="Practice coach" className="flex w-full min-w-0 flex-col border-t border-line lg:w-[360px] lg:shrink-0 lg:border-l lg:border-t-0">
      <div className="flex flex-col gap-1 border-b border-line px-5 py-[18px]">
        <div className="flex items-center gap-2.5">
          <span className="text-base font-bold tracking-[-0.01em]">Practice coach</span>
          <span className="ml-auto text-xs text-mute">{status}</span>
        </div>
        <div className="text-xs text-mute">{scorer === "ai" ? "Scored by the AI coach against this lesson's criteria." : "Demo scoring: a keyword check, not AI."}</div>
      </div>

      <div className="flex flex-col gap-[18px] p-5" aria-live="polite">
        <div className="flex flex-col gap-3 rounded-[20px] bg-surf p-4">
          <div className="text-sm font-bold">{mode === "practice" ? "Your turn" : mode === "ask" ? "Coming up: practice" : "What you practiced"}</div>
          {mode === "review" ? (
            <ul className="flex flex-col gap-2">{body.practice.rubric.map((c) => <li key={c.id} className="flex items-center gap-2 text-sm"><Icon name="check" size={14} className="text-acc" />{c.title}</li>)}</ul>
          ) : (
            <>
              <div className="text-sm leading-normal">{mode === "practice" ? body.practice.instruction : "You will write the request for a fictional package and the coach will score it on three criteria."}</div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5">
                <Icon name="doc" size={20} className="text-acc" />
                <span className="flex min-w-0 flex-col"><span className="text-[13px] font-semibold">{body.practice.sample.title}</span><span className="text-xs text-mute">{body.practice.sample.meta}</span></span>
              </div>
              {mode === "ask" ? <Link href={practiceHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-ink no-underline hover:bg-line">Practice now</Link> : null}
            </>
          )}
        </div>

        {messages.map((m, i) =>
          m.from === "learner" ? (
            <div key={i} className="max-w-[88%] self-end rounded-[20px_20px_6px_20px] bg-ink px-3.5 py-3 text-sm leading-normal text-white">{m.text}</div>
          ) : (
            <div key={i} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-acc text-xs font-bold text-white">Ai</span>
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                {m.results ? <Results results={m.results} /> : null}
                <div className="text-sm leading-relaxed">{m.text}</div>
              </div>
            </div>
          ),
        )}

        {pending ? <div role="status" className="text-sm text-mute">The coach is working</div> : null}

        {passed ? (
          <Link href={takeawayHref} className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-acc px-6 text-[15px] font-semibold text-white no-underline hover:bg-acc-deep">Go to your takeaway<Icon name="arrow" size={16} /></Link>
        ) : null}

        {mode === "practice" && attempts >= 2 && !passed ? (
          <button type="button" onClick={() => setDraft(body.practice.model)} className="min-h-11 cursor-pointer self-start rounded-full bg-surf px-4 text-sm font-semibold hover:bg-line">Show a model answer</button>
        ) : null}

        <div className="flex flex-col gap-2.5">
          <div className="text-sm font-semibold">{mode === "practice" ? "Questions" : "Ask about this lesson"}</div>
          <div className="flex flex-col items-start gap-2">
            {body.questions.map((q) => (
              <button key={q.q} type="button" onClick={() => send(q.q, "question")} className="min-h-11 cursor-pointer rounded-full bg-surf px-4 py-2 text-left text-[13px] font-medium hover:bg-line">{q.q}</button>
            ))}
          </div>
        </div>
      </div>

      <form className="mt-auto flex flex-col gap-2 border-t border-line px-5 pb-5 pt-4" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
        <div className="flex items-end gap-2.5 rounded-[20px] bg-surf py-2.5 pl-4 pr-2.5 ring-1 ring-transparent focus-within:ring-acc">
          <label htmlFor={inputId} className="sr-only">{mode === "practice" ? "Your request" : "Ask the coach a question"}</label>
          <textarea id={inputId} rows={mode === "practice" ? 4 : 2} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={mode === "practice" ? "Write your request" : "Ask the coach a question"} className="min-h-11 min-w-0 flex-1 resize-none bg-transparent text-sm leading-normal outline-none placeholder:text-mute" />
          <button type="submit" aria-label="Send to coach" disabled={pending} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-acc text-white hover:bg-acc-deep disabled:opacity-50"><Icon name="arrow" size={18} /></button>
        </div>
        <div className="text-xs text-mute">Never enter real customer or member information here.</div>
      </form>
    </aside>
  );
}
