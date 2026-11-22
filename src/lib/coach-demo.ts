import type { RubricCriterion } from "@/content/schema";

export type CriterionResult = { id: string; title: string; met: boolean; note: string };

/**
 * Demo-mode scoring: a keyword check against the rubric's signals.
 * It is not AI and is replaced by the gateway call in BP-10.
 */
export function scoreAttempt(attempt: string, rubric: RubricCriterion[]): CriterionResult[] {
  const text = attempt.toLowerCase();
  return rubric.map((c) => {
    const met = c.signals.every((alternatives) => alternatives.some((s) => text.includes(s.toLowerCase())));
    return { id: c.id, title: c.title, met, note: met ? "" : c.hint };
  });
}
