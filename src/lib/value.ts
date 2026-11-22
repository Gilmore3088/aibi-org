export type ValueInput = { before: number; after: number; perMonth: number };

/** Hours saved each month from the learner's own numbers. Never negative. */
export function hoursSavedPerMonth({ before, after, perMonth }: ValueInput): number {
  const values = [before, after, perMonth];
  if (values.some((v) => !Number.isFinite(v) || v < 0)) return 0;
  return Math.max(0, ((before - after) * perMonth) / 60);
}

export const formatHours = (hours: number) => hours.toFixed(1);
