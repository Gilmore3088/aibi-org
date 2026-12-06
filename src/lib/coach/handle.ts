import type { LanguageModel } from "ai";
import { MAX_ATTEMPT_LENGTH, type AttemptRecord } from "@/lib/attempts";
import { scoreAttempt, type CriterionResult } from "@/lib/coach-demo";
import { getLesson, getTool, register } from "@/lib/content";
import { canOpen, type Learner } from "@/lib/learner-state";
import { answerWithModel, scoreWithModel, writtenAnswer, type Answer } from "./score";

export type CoachRequest = { course: string; lesson: string; kind: "attempt" | "question"; text: string };

export type CoachError = "not-found" | "sign-in" | "locked" | "empty" | "too-long" | "limit";
export type CoachReply =
  | { ok: false; error: CoachError }
  | { ok: true; kind: "attempt"; results: CriterionResult[]; passed: boolean; scorer: "ai" | "keyword"; saved: boolean }
  | { ok: true; kind: "question"; answer: string; source: Answer["source"] | "demo" };

export type CoachDeps = {
  learner: Learner;
  /** null when no AI key is set. */
  model: LanguageModel | null;
  /** Counts one AI call; false when the learner has reached today's limit. */
  allow(userId: string): Promise<boolean>;
  record(attempt: AttemptRecord): Promise<boolean>;
};

export const MAX_QUESTION_LENGTH = 500;
const DEMO_ANSWER = "The AI coach is not connected in this demo, so it answers the suggested questions only.";

/**
 * One coach request: score a practice attempt, or answer a question about the lesson.
 * The AI model is used only for a signed-in learner who is under the daily limit;
 * otherwise attempts are scored by the keyword check and say so.
 */
export async function handleCoach(request: CoachRequest, deps: CoachDeps): Promise<CoachReply> {
  const found = getLesson(request.course, request.lesson);
  if (!found) return { ok: false, error: "not-found" };
  const text = request.text.trim();
  if (!text) return { ok: false, error: "empty" };
  if (text.length > (request.kind === "attempt" ? MAX_ATTEMPT_LENGTH : MAX_QUESTION_LENGTH)) return { ok: false, error: "too-long" };

  const { learner } = deps;
  const { course, lesson } = found;
  if (learner.mode === "account") {
    // Anyone may ask about a free preview; practising needs an account so the result can be kept.
    if (!learner.userId && (request.kind === "attempt" || !lesson.free)) return { ok: false, error: "sign-in" };
    if (!canOpen(learner, course, lesson)) return { ok: false, error: "locked" };
  }
  const useModel = deps.model !== null && learner.userId !== null;

  if (request.kind === "question") {
    const written = writtenAnswer(lesson, text);
    if (written) return { ok: true, kind: "question", answer: written, source: "lesson" };
    if (!useModel) return { ok: true, kind: "question", answer: DEMO_ANSWER, source: "demo" };
    if (!(await deps.allow(learner.userId!))) return { ok: false, error: "limit" };
    const answer = await answerWithModel(deps.model!, lesson, getTool(lesson.tool), register.filter((r) => lesson.body.sources.includes(r.id)), text);
    return { ok: true, kind: "question", answer: answer.text, source: answer.source };
  }

  let scored: { results: CriterionResult[]; scorer: "ai" | "keyword" };
  if (useModel) {
    if (!(await deps.allow(learner.userId!))) return { ok: false, error: "limit" };
    scored = await scoreWithModel(deps.model!, lesson, text);
  } else {
    scored = { results: scoreAttempt(text, lesson.body.practice.rubric), scorer: "keyword" };
  }
  const passed = scored.results.every((r) => r.met);
  const saved = learner.userId
    ? await deps.record({ userId: learner.userId, course: course.slug, lesson: lesson.slug, tool: lesson.tool, text, results: scored.results, passed, scorer: scored.scorer })
    : false;
  return { ok: true, kind: "attempt", results: scored.results, passed, scorer: scored.scorer, saved };
}
