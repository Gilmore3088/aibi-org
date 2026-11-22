import Link from "next/link";
import { Icon } from "../ui";

const STEPS = ["Task", "Wrong way", "Right way", "Practice", "Takeaway"] as const;

/** current is 1 to 5; pass 6 when the lesson is complete. */
export function StepTracker({ base, current }: { base: string; current: number }) {
  const href = (i: number) => (i <= 3 ? base : i === 4 ? `${base}/practice` : `${base}/takeaway`);
  return (
    <nav aria-label="Lesson steps">
      <ol className="flex flex-wrap gap-3">
        {STEPS.map((name, idx) => {
          const i = idx + 1;
          const done = i < current;
          const on = i === current;
          return (
            <li key={name} className="min-w-0 flex-[1_1_100px]">
              <Link href={href(i)} aria-current={on ? "step" : undefined} className={`flex min-h-11 flex-col gap-2.5 no-underline ${on || done ? "text-ink" : "text-mute"}`}>
                <span className={`h-1 rounded-sm ${done ? "bg-acc" : on ? "bg-ink" : "bg-[#e0dccf]"}`} />
                <span className={`flex items-center gap-2 text-sm ${on ? "font-bold" : "font-medium"}`}>
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? "bg-acc text-white" : on ? "bg-ink text-white" : "border-[1.5px] border-rule"}`}>
                    {done ? <Icon name="check" size={13} /> : i}
                  </span>
                  {name}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
