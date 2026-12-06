import { createGateway, type LanguageModel } from "ai";
import { env } from "@/lib/env";

/** The model used when COACH_MODEL is not set. */
export const DEFAULT_COACH_MODEL = "anthropic/claude-haiku-5.5";

/**
 * The coach's model, reached through the Vercel AI Gateway, or null when no key is set.
 * To change provider or model, set COACH_MODEL to another "provider/model" name; no code changes.
 */
export function coachModel(): LanguageModel | null {
  if (!env.AI_GATEWAY_API_KEY) return null;
  return createGateway({ apiKey: env.AI_GATEWAY_API_KEY })(env.COACH_MODEL ?? DEFAULT_COACH_MODEL);
}
