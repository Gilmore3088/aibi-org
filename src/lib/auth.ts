import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export { isProtected, safeNext, signInHref } from "./auth-paths";
import { signInHref } from "./auth-paths";

export type SessionUser = { id: string; email: string | null };

/** The signed-in user, or null when signed out or when accounts are not connected. */
export async function getUser(): Promise<SessionUser | null> {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user ? { id: data.user.id, email: data.user.email ?? null } : null;
}

/** Sends a signed-out visitor to sign-in. Does nothing in demo mode. */
export async function requireUser(next: string): Promise<SessionUser | null> {
  const supabase = await createClient();
  if (!supabase) return null;
  const user = await getUser();
  if (!user) redirect(signInHref(next));
  return user;
}
