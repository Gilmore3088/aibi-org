import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAttempt } from "@/lib/attempts";
import { coachModel } from "@/lib/coach/gateway";
import { handleCoach, type CoachError } from "@/lib/coach/handle";
import { allowCoachCall } from "@/lib/coach/limits";
import { getLearner } from "@/lib/learner";

const body = z.object({ course: z.string().max(80), lesson: z.string().max(80), kind: z.enum(["attempt", "question"]), text: z.string().max(20_000) });

const STATUS: Record<CoachError, number> = { "not-found": 404, "sign-in": 401, locked: 403, empty: 400, "too-long": 413, limit: 429 };

/** Scores a practice attempt or answers a question about a lesson. */
export async function POST(request: Request) {
  const parsed = body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "empty" }, { status: 400 });
  const reply = await handleCoach(parsed.data, { learner: await getLearner(), model: coachModel(), allow: allowCoachCall, record: recordAttempt });
  return NextResponse.json(reply, { status: reply.ok ? 200 : STATUS[reply.error] });
}
