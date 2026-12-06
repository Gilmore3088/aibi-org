"use client";

import { useId, useState } from "react";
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

export function ChoiceChips({ label, options, hint, name }: { label: string; options: string[]; hint?: string; name?: string }) {
  const labelId = useId();
  const [picked, setPicked] = useState(options[0]);
  return (
    <div className="flex flex-col gap-2.5">
      <span id={labelId} className="text-sm font-medium">{label}</span>
      {name ? <input type="hidden" name={name} value={picked} /> : null}
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === picked} onClick={() => setPicked(o)} className={`min-h-11 cursor-pointer rounded-full border px-3.5 text-sm font-medium ${o === picked ? "border-ink bg-ink text-white" : "border-soft bg-white hover:bg-surf"}`}>{o}</button>
        ))}
      </div>
      {hint ? <span className="text-[13px] text-mute">{hint}</span> : null}
    </div>
  );
}

export function ChoiceCards({ options, name }: { options: { title: string; detail: string }[]; name?: string }) {
  const [picked, setPicked] = useState(0);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {name ? <input type="hidden" name={name} value={options[picked].title} /> : null}
      {options.map((o, i) => (
        <button key={o.title} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)} className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left ${i === picked ? "border-2 border-acc bg-acc-tint" : "border border-soft bg-white hover:bg-surf"}`}>
          <span className={`mt-px size-5 shrink-0 rounded-full bg-white ${i === picked ? "border-[6px] border-acc" : "border-[1.5px] border-rule"}`} />
          <span className="flex flex-col gap-0.5"><span className="text-[15px] font-semibold">{o.title}</span><span className="text-[13px] text-body">{o.detail}</span></span>
        </button>
      ))}
    </div>
  );
}
