import type { RubricCriterion } from "@/content/schema";

const COUNT = ["", "one thing", "two things", "three things", "four things", "five things"];

/** The scoring criteria, shown before the learner writes anything. */
export function Rubric({ rubric }: { rubric: RubricCriterion[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="text-sm font-semibold">The coach checks {COUNT[rubric.length] ?? `${rubric.length} things`}</h2>
      <ul className="flex flex-wrap gap-2.5">
        {rubric.map((c, i) => (
          <li key={c.id} className="flex min-w-0 flex-[1_1_180px] items-center gap-2.5 rounded-2xl bg-surf px-4 py-3.5">
            <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
            <span className="text-sm font-semibold leading-snug">{c.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
