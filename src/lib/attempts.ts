import type { CriterionResult } from "./coach-demo";
import { createAdminClient } from "./supabase/admin";

export const MAX_ATTEMPT_LENGTH = 4000;

export type AttemptRecord = { userId: string; course: string; lesson: string; tool: string; text: string; results: CriterionResult[]; passed: boolean; scorer: "ai" | "keyword" };

/**
 * Stores one scored attempt. On a pass the database function also completes
 * the lesson and adds its tool to the learner's toolkit, in one transaction.
 * Returns false when nothing could be stored.
 */
export async function recordAttempt(a: AttemptRecord): Promise<boolean> {
  const db = createAdminClient();
  if (!db) return false;
  const { error } = await db.rpc("record_attempt", { p_user: a.userId, p_course: a.course, p_lesson: a.lesson, p_tool: a.tool, p_text: a.text, p_results: a.results, p_passed: a.passed, p_scorer: a.scorer });
  if (error) console.error("could not store attempt", error.message);
  return !error;
}
