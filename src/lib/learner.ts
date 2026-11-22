import { courses, getTool, lessonForTool } from "./content";
import { demo, isComplete } from "./demo";
import { hoursSavedPerMonth } from "./value";

/** Tools the demo learner has earned: one per completed lesson. */
export function earnedToolSlugs(): string[] {
  return courses.flatMap((c) => c.lessons.filter((l) => isComplete(c.slug, l.slug)).map((l) => l.tool));
}

export function totalHoursSaved(toolSlugs: string[] = earnedToolSlugs()): number {
  return toolSlugs.reduce((sum, slug) => sum + (demo.receipts[slug] ? hoursSavedPerMonth(demo.receipts[slug]) : 0), 0);
}

export function toolSource(slug: string): string {
  const found = lessonForTool(slug);
  return found ? `Lesson ${found.index + 1}` : "";
}

export const toolsFor = (slugs: string[]) => slugs.map((s) => getTool(s)).filter((t) => t !== undefined);
