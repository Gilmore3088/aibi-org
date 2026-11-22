"use client";

import { useState } from "react";
import { formatHours, hoursSavedPerMonth, type ValueInput } from "@/lib/value";

const FIELDS: { key: keyof ValueInput; label: string }[] = [
  { key: "before", label: "Minutes this takes you today" },
  { key: "after", label: "Minutes it took just now" },
  { key: "perMonth", label: "Times you do it each month" },
];

export function ValueReceipt({ initial }: { initial: ValueInput }) {
  const [values, setValues] = useState(initial);
  return (
    <section aria-label="What this saves you" className="overflow-hidden rounded-[14px] border border-line">
      <div className="flex flex-col gap-3 px-5 py-[18px]">
        <div className="text-[15px] font-bold">What this saves you</div>
        {FIELDS.map((f) => (
          <div key={f.key} className="flex items-center justify-between gap-4">
            <label htmlFor={`v-${f.key}`} className="text-sm">{f.label}</label>
            <input
              id={`v-${f.key}`}
              type="number"
              min={0}
              inputMode="numeric"
              value={Number.isFinite(values[f.key]) ? values[f.key] : ""}
              onChange={(e) => setValues({ ...values, [f.key]: e.target.value === "" ? Number.NaN : Number(e.target.value) })}
              className="h-11 w-[84px] rounded-lg border border-rule bg-white px-3 text-right text-[15px] font-semibold"
            />
          </div>
        ))}
      </div>
      <div className="flex items-baseline justify-between gap-4 bg-acc-tint px-5 py-4 text-acc-deep" aria-live="polite">
        <span className="text-sm font-semibold">Hours saved each month</span>
        <span className="text-[34px] font-bold tracking-[-0.03em] tabular-nums">{formatHours(hoursSavedPerMonth(values))}</span>
      </div>
      <p className="border-t border-line px-5 py-3 text-xs text-mute">Sample entries shown. The estimate uses only the numbers you enter.</p>
    </section>
  );
}
