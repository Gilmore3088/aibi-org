"use server";

import { z } from "zod";
import { getTool } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

const input = z.object({
  tool: z.string().max(80),
  before: z.number().min(0).max(100_000),
  after: z.number().min(0).max(100_000),
  perMonth: z.number().min(0).max(100_000),
});

export type SaveReceiptResult = { saved: true } | { saved: false; reason: "demo" | "sign-in" | "invalid" | "failed" };

/** Saves the learner's own time numbers for one tool. Row-level security limits the write to their own row. */
export async function saveReceipt(values: { tool: string; before: number; after: number; perMonth: number }): Promise<SaveReceiptResult> {
  const parsed = input.safeParse(values);
  if (!parsed.success || !getTool(parsed.data.tool)) return { saved: false, reason: "invalid" };
  const supabase = await createClient();
  if (!supabase) return { saved: false, reason: "demo" };
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { saved: false, reason: "sign-in" };
  const { error } = await supabase.from("value_receipts").upsert(
    { user_id: data.user.id, tool_slug: parsed.data.tool, minutes_before: parsed.data.before, minutes_after: parsed.data.after, times_per_month: parsed.data.perMonth, updated_at: new Date().toISOString() },
    { onConflict: "user_id,tool_slug" },
  );
  return error ? { saved: false, reason: "failed" } : { saved: true };
}
