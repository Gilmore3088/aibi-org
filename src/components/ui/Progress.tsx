import Link from "next/link";

const STEPS = ["Task", "Wrong way", "Right way", "Practice", "Takeaway"] as const;

/**
 * current is 1 to 5; pass 6 when the lesson is complete.
 * reach is the furthest step the learner may open: steps beyond it are shown but are not links.
 */
export function StepTracker({ base, current, reach = 5 }: { base: string; current: number; reach?: number }) {
  const href = (i: number) => (i <= 3 ? base : i === 4 ? `${base}/practice` : `${base}/takeaway`);
  return (
    <nav aria-label="Lesson steps">
      <ol className="flex gap-1.5">
        {STEPS.map((name, idx) => {
          const i = idx + 1;
          const done = i < current;
          const on = i === current;
          return (
            <li key={name} className="min-w-0 flex-1">
              {(() => {
                const inner = (
                  <>
                    <span className={`h-1 rounded-full ${done ? "bg-acc" : on ? "bg-ink" : "bg-line"}`} />
                    <span className={`truncate text-[13px] ${on ? "font-semibold text-ink" : done ? "text-ink" : "text-mute"}`}>{name}{done ? <span className="sr-only"> (done)</span> : i > reach ? <span className="sr-only"> (after practice)</span> : null}</span>
                  </>
                );
                return i <= reach
                  ? <Link href={href(i)} aria-current={on ? "step" : undefined} className="flex min-h-11 flex-col gap-2 no-underline">{inner}</Link>
                  : <span className="flex min-h-11 flex-col gap-2">{inner}</span>;
              })()}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="h-1.5 rounded-full bg-line">
      <div className="h-1.5 rounded-full bg-acc" style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  );
}
