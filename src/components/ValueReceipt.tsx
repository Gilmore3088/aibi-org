"use client";

import { useId, useState, useTransition } from "react";
import { saveReceipt } from "@/app/actions/receipt";
import { formatHours, hoursSavedPerMonth, type ValueInput } from "@/lib/value";
import { Button } from "./ui";

const FIELDS: { key: keyof ValueInput; label: string; short: string }[] = [
  { key: "before", label: "Minutes this takes you today", short: "min today" },
  { key: "after", label: "Minutes it took just now", short: "min with the tool" },
  { key: "perMonth", label: "Times you do it each month", short: "times a month" },
];
const EMPTY: ValueInput = { before: Number.NaN, after: Number.NaN, perMonth: Number.NaN };

/**
 * Three numbers from the learner and the hours they save each month.
 * In demo mode the numbers are samples and nothing is saved. With an account
 * the learner enters their own and saves them; only saved numbers count in totals.
 */
export function ValueReceipt({ tool, initial, mode }: { tool: string; initial: ValueInput | null; mode: "demo" | "account" }) {
  const id = useId();
  const [values, setValues] = useState(initial ?? EMPTY);
  const [status, setStatus] = useState<"idle" | "saved" | "error">(initial && mode === "account" ? "saved" : "idle");
  const [pending, startTransition] = useTransition();
  const complete = FIELDS.every((f) => Number.isFinite(values[f.key]) && values[f.key] >= 0);

  function save() {
    startTransition(async () => {
      const result = await saveReceipt({ tool, ...values });
      setStatus(result.saved ? "saved" : "error");
    });
  }

  return (
    <section aria-label="What this saves you" className="flex flex-col items-center gap-6 rounded-[24px] bg-acc-tint px-6 py-10 text-center text-acc-deep">
      <div className="flex flex-col items-center gap-1" aria-live="polite">
        <span className="text-[64px] font-semibold leading-none tracking-[-0.05em] tabular-nums md:text-[80px]">{formatHours(hoursSavedPerMonth(values))}</span>
        <span className="text-[17px] font-medium">hours saved each month</span>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {FIELDS.map((f) => (
          <div key={f.key} className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4">
            <label htmlFor={`${id}-${f.key}`} className="sr-only">{f.label}</label>
            <input
              id={`${id}-${f.key}`}
              type="number"
              min={0}
              inputMode="numeric"
              placeholder="0"
              value={Number.isFinite(values[f.key]) ? values[f.key] : ""}
              onChange={(e) => { setValues({ ...values, [f.key]: e.target.value === "" ? Number.NaN : Number(e.target.value) }); setStatus("idle"); }}
              className="h-11 w-[68px] rounded-full bg-surf px-2 text-center text-[15px] font-semibold text-ink"
            />
            <span aria-hidden="true" className="text-sm text-ink">{f.short}</span>
          </div>
        ))}
      </div>
      {mode === "demo" ? (
        <p className="text-xs">Sample numbers. Change them to yours.</p>
      ) : (
        <div className="flex flex-col items-center gap-2">
          {status === "saved" ? null : <Button variant="dark" onClick={save} disabled={!complete || pending}>{pending ? "Saving" : "Save my numbers"}</Button>}
          <p role="status" className="min-h-4 text-xs">
            {status === "saved" ? "Saved. Counted in your total." : status === "error" ? "Could not save. Try again." : initial ? "Changed. Save to update your total." : "Your own estimate. Enter all three to see your time saved."}
          </p>
        </div>
      )}
    </section>
  );
}
