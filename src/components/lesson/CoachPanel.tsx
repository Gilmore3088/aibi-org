"use client";

import Link from "next/link";
import { useState } from "react";
import type { LessonBody } from "@/content/schema";
import { scoreAttempt, type CriterionResult } from "@/lib/coach-demo";
import { Icon } from "../ui";

type Message =
  | { from: "learner"; text: string }
  | { from: "coach"; text: string; results?: CriterionResult[] };

function Results({ results }: { results: CriterionResult[] }) {
  const passed = results.every((r) => r.met);
  return (
    <div className={`flex flex-col gap-3 rounded-xl border p-3.5 ${passed ? "border-acc bg-acc-tint" : "border-line"}`}>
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

export function CoachPanel({ body, mode, takeawayHref, practiceHref }: { body: LessonBody; mode: "ask" | "practice" | "review"; takeawayHref: string; practiceHref: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState(mode === "practice" ? body.practice.example : "");
  const [passed, setPassed] = useState(false);
  const attempts = messages.filter((m) => m.from === "coach" && m.results).length;

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const known = body.questions.find((q) => q.q === trimmed);
    let reply: Message;
    if (known) {
      reply = { from: "coach", text: known.a };
    } else if (mode === "practice") {
      const results = scoreAttempt(trimmed, body.practice.rubric);
      const met = results.filter((r) => r.met).length;
      const all = met === results.length;
      if (all) setPassed(true);
      reply = {
        from: "coach",
        results,
        text: all ? "Every criterion is met. Your template is ready." : `${met} of ${results.length} criteria met. Revise your request and send it again.`,
      };
    } else {
      reply = { from: "coach", text: "In this demo the coach answers the suggested questions only. Open-ended answers arrive with the AI connection." };
    }
    setMessages([...messages, { from: "learner", text: trimmed }, reply]);
    setDraft("");
  }

  const status = mode === "ask" ? "Unlocks at step 4" : mode === "review" ? "Lesson complete" : attempts ? `Attempt ${attempts}` : "Step 4 of 5";
  return (
    <aside aria-label="Practice coach" className="flex w-full min-w-0 flex-col border-t border-line lg:w-[372px] lg:shrink-0 lg:border-l lg:border-t-0">
      <div className="flex flex-col gap-1 border-b border-line px-5 py-[18px]">
        <div className="flex items-center gap-2.5">
          <span className="text-base font-bold tracking-[-0.01em]">Practice coach</span>
          <span className="rounded-[5px] bg-acc-tint px-[7px] py-[3px] text-[11px] font-bold tracking-[0.05em] text-acc">AI</span>
          <span className="ml-auto text-xs text-mute">{status}</span>
        </div>
        <div className="text-[13px] text-mute">Demo scoring: a keyword check against the rubric, not AI.</div>
      </div>

      <div className="flex flex-col gap-[18px] p-5" aria-live="polite">
        <div className="flex flex-col gap-2.5 rounded-xl bg-surf p-4">
          <div className="text-sm font-bold">{mode === "practice" ? "Your turn" : mode === "ask" ? "Coming up: practice" : "What you practiced"}</div>
          {mode === "review" ? (
            <ul className="flex flex-col gap-2">{body.practice.rubric.map((c) => <li key={c.id} className="flex items-center gap-2 text-sm"><Icon name="check" size={14} className="text-acc" />{c.title}</li>)}</ul>
          ) : (
            <>
              <div className="text-sm leading-normal">{mode === "practice" ? body.practice.instruction : "You will write the request for a fictional package and the coach will score it on three criteria."}</div>
              <div className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-3 py-2.5">
                <Icon name="doc" size={20} className="text-acc" />
                <span className="flex min-w-0 flex-col"><span className="text-[13px] font-semibold">{body.practice.sample.title}</span><span className="text-xs text-mute">{body.practice.sample.meta}</span></span>
              </div>
              {mode === "ask" ? <Link href={practiceHref} className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-rule bg-white px-4 text-sm font-semibold text-ink no-underline hover:bg-surf">Skip the video and practice now</Link> : null}
            </>
          )}
        </div>

        {messages.map((m, i) =>
          m.from === "learner" ? (
            <div key={i} className="max-w-[88%] self-end rounded-[14px_14px_4px_14px] bg-ink px-3.5 py-3 text-sm leading-normal text-white">{m.text}</div>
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

        {passed ? (
          <Link href={takeawayHref} className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-[10px] bg-acc px-5 text-[15px] font-semibold text-white no-underline hover:bg-acc-deep">Go to your takeaway<Icon name="arrow" size={16} /></Link>
        ) : null}

        {mode === "practice" && attempts >= 2 && !passed ? (
          <button type="button" onClick={() => setDraft(body.practice.model)} className="min-h-11 cursor-pointer self-start rounded-[10px] border border-rule bg-white px-4 text-sm font-semibold hover:bg-surf">Show a model answer</button>
        ) : null}

        <div className="flex flex-col gap-2.5">
          <div className="text-sm font-bold">{mode === "practice" ? "Questions" : "Ask about this lesson"}</div>
          <div className="flex flex-col items-start gap-2">
            {body.questions.map((q) => (
              <button key={q.q} type="button" onClick={() => send(q.q)} className="min-h-10 cursor-pointer rounded-full border border-rule bg-white px-3.5 py-2 text-left text-[13px] font-medium hover:bg-surf">{q.q}</button>
            ))}
          </div>
        </div>
      </div>

      <form className="mt-auto flex flex-col gap-2 border-t border-line px-5 pb-5 pt-4" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
        <div className="flex items-end gap-2.5 rounded-xl border border-rule py-2.5 pl-3.5 pr-2.5 focus-within:border-acc">
          <label htmlFor="coach-input" className="sr-only">{mode === "practice" ? "Your request" : "Ask the coach a question"}</label>
          <textarea id="coach-input" rows={mode === "practice" ? 4 : 2} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={mode === "practice" ? "Write your request" : "Ask the coach a question"} className="min-w-0 flex-1 resize-none bg-transparent text-sm leading-normal outline-none placeholder:text-mute" />
          <button type="submit" aria-label="Send to coach" className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-acc text-white hover:bg-acc-deep"><Icon name="arrow" size={18} /></button>
        </div>
        <div className="text-xs text-mute">Never enter real customer or member information here.</div>
      </form>
    </aside>
  );
}
