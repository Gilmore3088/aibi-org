import { generateText, Output, type LanguageModel } from "ai";
import { z } from "zod";
import type { Lesson, RegisterEntry, Tool } from "@/content/schema";
import { scoreAttempt, type CriterionResult } from "@/lib/coach-demo";
import { DECLINE, lessonContext, questionPrompt, scoringPrompt } from "./prompts";

const scoreSchema = z.object({
  criteria: z.array(z.object({ id: z.string(), met: z.boolean(), reason: z.string() })),
});

export type Scored = { results: CriterionResult[]; scorer: "ai" | "keyword" };

/**
 * Scores an attempt with the model. If the model fails, or does not return
 * exactly one verdict per criterion, the keyword check is used instead so the
 * learner always gets a result, and the result says which scorer produced it.
 */
export async function scoreWithModel(model: LanguageModel, lesson: Lesson, attempt: string): Promise<Scored> {
  const rubric = lesson.body.practice.rubric;
  const fallback = (): Scored => ({ results: scoreAttempt(attempt, rubric), scorer: "keyword" });
  try {
    const { output } = await generateText({ model, ...scoringPrompt(lesson, attempt), output: Output.object({ schema: scoreSchema }), temperature: 0, maxOutputTokens: 600 });
    const byId = new Map(output.criteria.map((c) => [c.id, c]));
    if (byId.size !== rubric.length || rubric.some((c) => !byId.has(c.id))) return fallback();
    return {
      scorer: "ai",
      results: rubric.map((c) => {
        const verdict = byId.get(c.id)!;
        return { id: c.id, title: c.title, met: verdict.met, note: verdict.reason.trim().slice(0, 240) || (verdict.met ? "" : c.hint) };
      }),
    };
  } catch (error) {
    console.error("coach scoring failed, using the keyword check", error instanceof Error ? error.message : error);
    return fallback();
  }
}

const answerSchema = z.object({ inScope: z.boolean(), answer: z.string() });

export type Answer = { text: string; source: "lesson" | "ai" | "declined" | "unavailable" };

/** A question that matches one of the lesson's own written answers needs no model. */
export function writtenAnswer(lesson: Lesson, question: string): string | undefined {
  const asked = question.trim().toLowerCase().replace(/[?.!\s]+$/, "");
  return lesson.body.questions.find((q) => q.q.toLowerCase().replace(/[?.!\s]+$/, "") === asked)?.a;
}

export async function answerWithModel(model: LanguageModel, lesson: Lesson, tool: Tool | undefined, sources: RegisterEntry[], question: string): Promise<Answer> {
  try {
    const { output } = await generateText({ model, ...questionPrompt(lessonContext(lesson, tool, sources), question), output: Output.object({ schema: answerSchema }), temperature: 0, maxOutputTokens: 400 });
    if (!output.inScope || !output.answer.trim()) return { text: DECLINE, source: "declined" };
    return { text: output.answer.trim(), source: "ai" };
  } catch (error) {
    console.error("coach answer failed", error instanceof Error ? error.message : error);
    return { text: "The coach could not answer just now. Try again in a moment, or use the suggested questions.", source: "unavailable" };
  }
}
