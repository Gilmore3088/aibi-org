import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

/**
 * Server-only client that bypasses row-level security. Use it only in route
 * handlers for work a learner must not be able to do themselves: recording a
 * lead, granting a course after payment, issuing a certificate.
 * Returns null when Supabase is not configured.
 */
export function createAdminClient() {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
