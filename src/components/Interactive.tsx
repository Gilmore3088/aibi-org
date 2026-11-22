"use client";

import { useState } from "react";
import { Button, Icon } from "./ui";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="secondary"
      className="min-h-11 px-4 text-sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      <Icon name={copied ? "check" : "copy"} size={15} />
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </Button>
  );
}

export function ChoiceChips({ label, options, hint }: { label: string; options: string[]; hint?: string }) {
  const [picked, setPicked] = useState(options[0]);
  return (
    <div className="flex flex-col gap-2.5">
      <span id="chips-label" className="text-sm font-semibold">{label}</span>
      <div role="group" aria-labelledby="chips-label" className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === picked} onClick={() => setPicked(o)} className={`min-h-11 cursor-pointer rounded-full border px-3.5 text-sm font-medium ${o === picked ? "border-ink bg-ink text-white" : "border-soft bg-white hover:bg-surf"}`}>{o}</button>
        ))}
      </div>
      {hint ? <span className="text-[13px] text-mute">{hint}</span> : null}
    </div>
  );
}

export function ChoiceCards({ options }: { options: { title: string; detail: string }[] }) {
  const [picked, setPicked] = useState(0);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((o, i) => (
        <button key={o.title} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)} className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left ${i === picked ? "border-2 border-acc bg-acc-tint" : "border border-soft bg-white hover:bg-surf"}`}>
          <span className={`mt-px size-5 shrink-0 rounded-full bg-white ${i === picked ? "border-[6px] border-acc" : "border-[1.5px] border-rule"}`} />
          <span className="flex flex-col gap-0.5"><span className="text-[15px] font-semibold">{o.title}</span><span className="text-[13px] text-mute">{o.detail}</span></span>
        </button>
      ))}
    </div>
  );
}

export function PlaybookForm({ files }: { files: { slug: string; title: string }[] }) {
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const [email, setEmail] = useState("");
  if (state === "done") {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-[10px] bg-acc-tint px-4 py-3 text-sm text-acc-deep">
        <span className="font-semibold">Email is not connected in this demo, so nothing was sent to {email}. Download the files here:</span>
        <span className="flex flex-wrap gap-x-5 gap-y-1">
          {files.map((f) => <a key={f.slug} href={`/downloads/playbooks/${f.slug}.pdf`} download className="font-semibold text-acc-deep underline">{f.title}</a>)}
        </span>
      </div>
    );
  }
  return (
    <form
      noValidate
      className="flex flex-wrap items-end gap-2.5"
      onSubmit={(e) => {
        e.preventDefault();
        setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "done" : "error");
      }}
    >
      <div className="flex min-w-0 max-w-[360px] flex-[1_1_260px] flex-col gap-1.5">
        <label htmlFor="pb-email" className="text-[13px] font-semibold">Work email</label>
        <input id="pb-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={state === "error"} aria-describedby="pb-help" placeholder="you@yourbank.com" className="h-12 rounded-[10px] border border-rule bg-white px-3.5 text-[15px]" />
      </div>
      <Button type="submit" variant="dark">Send me all three</Button>
      <span id="pb-help" className={`basis-full text-[13px] ${state === "error" ? "font-semibold text-rust-deep" : "text-mute"}`}>
        {state === "error" ? "Enter a valid email address." : "One email with the files. No account needed."}
      </span>
    </form>
  );
}
