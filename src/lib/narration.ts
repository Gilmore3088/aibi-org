import type { Lesson } from "@/content/schema";

export type NarrationSection = { heading: string; paragraphs: string[]; quote?: string; points?: string[] };

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/**
 * The planned narration for a lesson, built from its content. It is the script
 * the video is recorded from, and the text version shown on the page until a
 * recorded transcript replaces it.
 */
export function narration(lesson: Lesson): NarrationSection[] {
  const b = lesson.body;
  return [
    {
      heading: "The task",
      paragraphs: [`In this lesson you will learn to ${lowerFirst(lesson.title)}. ${b.summary}`, `This takes about ${lesson.minutes} minutes. You will see it done two ways, then try it yourself with the practice coach.`],
    },
    { heading: "The wrong way", paragraphs: ["This is what most people try first. Here is what goes wrong."], quote: `${b.wrong.strike} ${b.wrong.rest}`.trim(), points: b.wrong.points },
    { heading: "The right way", paragraphs: [`The same task, done properly, using the fictional sample "${b.practice.sample.title}". Notice what this request does.`], quote: b.right.prompt, points: b.right.points },
    { heading: "Your turn", paragraphs: [b.practice.instruction, "The coach checks:"], points: b.practice.rubric.map((c) => c.title) },
  ];
}
