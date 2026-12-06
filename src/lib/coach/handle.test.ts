import { MockLanguageModelV4 } from "ai/test";
import { describe, expect, it, vi } from "vitest";
import { courses } from "@/lib/content";
import { buildLearner, demoLearner, signedOut } from "@/lib/learner-state";
import { handleCoach, type CoachDeps } from "./handle";
import { DECLINE } from "./prompts";

const paid = courses.find((c) => c.slug === "ai-foundations-for-bankers")!;
const lesson = paid.lessons[2];
const rubric = lesson.body.practice.rubric;
const usage = { inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined }, outputTokens: { total: 1, text: 1, reasoning: undefined } };
const model = (reply: object) => new MockLanguageModelV4({ doGenerate: async () => ({ content: [{ type: "text" as const, text: JSON.stringify(reply) }], finishReason: { unified: "stop" as const, raw: undefined }, usage, warnings: [] }) });
const allMet = { criteria: rubric.map((c) => ({ id: c.id, met: true, reason: "Clearly done." })) };
const owner = buildLearner({ userId: "u1", email: "a@example.com", fullName: "Ana", enrollments: [paid.slug], progress: [], receipts: [] });
const visitor = buildLearner({ userId: "u2", email: "b@example.com", fullName: "Ben", enrollments: [], progress: [], receipts: [] });

function deps(over: Partial<CoachDeps> = {}) {
  const d = { learner: owner, model: null, allow: vi.fn(async () => true), record: vi.fn(async () => true), ...over };
  return d as CoachDeps & { allow: ReturnType<typeof vi.fn>; record: ReturnType<typeof vi.fn> };
}
const attempt = (text: string, l = lesson.slug) => ({ course: paid.slug, lesson: l, kind: "attempt" as const, text });
const question = (text: string, l = lesson.slug) => ({ course: paid.slug, lesson: l, kind: "question" as const, text });

describe("attempts", () => {
  it("with no AI key, scores by keyword, says so, and stores the attempt", async () => {
    const d = deps();
    const reply = await handleCoach(attempt(lesson.body.practice.model), d);
    expect(reply).toMatchObject({ ok: true, kind: "attempt", passed: true, scorer: "keyword", saved: true });
    expect(d.allow).not.toHaveBeenCalled();
    expect(d.record).toHaveBeenCalledWith(expect.objectContaining({ userId: "u1", course: paid.slug, lesson: lesson.slug, tool: lesson.tool, passed: true, scorer: "keyword" }));
  });

  it("with an AI key, scores with the model, counts the call and stores the result", async () => {
    const d = deps({ model: model(allMet) });
    const reply = await handleCoach(attempt("A request the keyword check would fail."), d);
    expect(reply).toMatchObject({ ok: true, passed: true, scorer: "ai", saved: true });
    expect(d.allow).toHaveBeenCalledWith("u1");
  });

  it("tells a learner over the daily limit, and neither scores nor stores", async () => {
    const d = deps({ model: model(allMet), allow: vi.fn(async () => false) });
    expect(await handleCoach(attempt("anything"), d)).toEqual({ ok: false, error: "limit" });
    expect(d.record).not.toHaveBeenCalled();
  });

  it("runs the scripted demo for the sample learner and stores nothing", async () => {
    const d = deps({ learner: demoLearner, model: null });
    expect(await handleCoach(attempt("Summarize this."), d)).toMatchObject({ ok: true, passed: false, scorer: "keyword", saved: false });
    expect(d.record).not.toHaveBeenCalled();
  });

  it("never spends the AI key on someone who is not signed in", async () => {
    const d = deps({ learner: demoLearner, model: model(allMet) });
    expect(await handleCoach(attempt("Summarize this."), d)).toMatchObject({ scorer: "keyword", passed: false });
    expect(d.allow).not.toHaveBeenCalled();
  });

  it("refuses signed-out visitors, locked lessons, empty and over-long text, and unknown lessons", async () => {
    expect(await handleCoach(attempt("x"), deps({ learner: signedOut }))).toEqual({ ok: false, error: "sign-in" });
    expect(await handleCoach(attempt("x"), deps({ learner: visitor }))).toEqual({ ok: false, error: "locked" });
    expect(await handleCoach(attempt("   "), deps())).toEqual({ ok: false, error: "empty" });
    expect(await handleCoach(attempt("x".repeat(4001)), deps())).toEqual({ ok: false, error: "too-long" });
    expect(await handleCoach(attempt("x", "no-such-lesson"), deps())).toEqual({ ok: false, error: "not-found" });
  });

  it("lets a learner without the course practise its free preview lesson", async () => {
    expect(await handleCoach(attempt("Summarize this.", paid.lessons[0].slug), deps({ learner: visitor }))).toMatchObject({ ok: true, kind: "attempt" });
  });
});

describe("questions", () => {
  it("answers a suggested question from the lesson without calling the model", async () => {
    const d = deps({ model: model({ inScope: true, answer: "from the model" }) });
    const q = lesson.body.questions[0];
    expect(await handleCoach(question(q.q), d)).toEqual({ ok: true, kind: "question", answer: q.a, source: "lesson" });
    expect(d.allow).not.toHaveBeenCalled();
  });

  it("answers an open question with the model when it is within the lesson", async () => {
    const d = deps({ model: model({ inScope: true, answer: "Check each ratio against its page." }) });
    expect(await handleCoach(question("How do I check the ratios?"), d)).toEqual({ ok: true, kind: "question", answer: "Check each ratio against its page.", source: "ai" });
    expect(d.allow).toHaveBeenCalledTimes(1);
  });

  it("declines a question outside the lesson and its sources", async () => {
    const d = deps({ model: model({ inScope: false, answer: "" }) });
    expect(await handleCoach(question("What does Regulation B say about adverse action notices?"), d)).toEqual({ ok: true, kind: "question", answer: DECLINE, source: "declined" });
  });

  it("with no AI key, says the coach is not connected instead of inventing an answer", async () => {
    const reply = await handleCoach(question("Something else entirely?"), deps());
    expect(reply).toMatchObject({ ok: true, source: "demo" });
    expect(reply.ok && reply.kind === "question" && reply.answer).toMatch(/not connected in this demo/);
  });

  it("applies the daily limit to open questions and a length limit to all", async () => {
    expect(await handleCoach(question("Open question?"), deps({ model: model({ inScope: true, answer: "x" }), allow: vi.fn(async () => false) }))).toEqual({ ok: false, error: "limit" });
    expect(await handleCoach(question("x".repeat(501)), deps())).toEqual({ ok: false, error: "too-long" });
  });

  it("lets a signed-out visitor ask about a free preview but not a paid lesson", async () => {
    const free = paid.lessons[0];
    expect(await handleCoach(question(free.body.questions[0].q, free.slug), deps({ learner: signedOut }))).toMatchObject({ ok: true, source: "lesson" });
    expect(await handleCoach(question("x"), deps({ learner: signedOut }))).toEqual({ ok: false, error: "sign-in" });
  });
});
