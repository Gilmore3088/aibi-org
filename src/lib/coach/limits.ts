import { env } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";

export const dailyLimit = () => env.COACH_DAILY_LIMIT ?? 60;

/**
 * Counts one AI coach call for a learner. Returns false when today's limit is
 * reached, or when the count cannot be kept, so an uncounted call is never made.
 */
export async function allowCoachCall(userId: string): Promise<boolean> {
  const db = createAdminClient();
  if (!db) return false;
  const { data, error } = await db.rpc("use_coach", { p_user: userId, p_limit: dailyLimit() });
  if (error) {
    console.error("could not count coach usage", error.message);
    return false;
  }
  return data === true;
}
