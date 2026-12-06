import { describe, expect, it } from "vitest";
import { courses } from "./content";
import { buildLearner, canOpen, completedCount, demoLearner, earnedToolSlugs, hasFinished, initialsOf, myCourses, nextLesson, totalHoursSaved } from "./learner-state";

const paid = courses.find((c) => c.slug === "ai-foundations-for-bankers")!;
const free = courses.find((c) => c.slug === "your-first-hour-with-ai")!;
const row = (lesson: string, done = true, course = paid.slug) => ({ course_slug: course, lesson_slug: lesson, practice_passed_at: "2026-11-22", completed_at: done ? "2026-11-22" : null });
const base = { userId: "u1", email: "ana@example.com", fullName: "Ana Maria Example", enrollments: [] as string[], progress: [] as ReturnType<typeof row>[], receipts: [] };

describe("buildLearner", () => {
  it("derives the name parts", () => {
    const l = buildLearner(base);
    expect([l.firstName, l.initials]).toEqual(["Ana", "AE"]);
    expect(initialsOf("", "zed@example.com")).toBe("Z");
  });
  it("gives every learner the free course and only bought paid courses", () => {
    expect(buildLearner(base).owned).toEqual([free.slug]);
    expect(buildLearner({ ...base, enrollments: [paid.slug] }).owned).toContain(paid.slug);
  });
  it("separates passed practice from completed lessons", () => {
    const l = buildLearner({ ...base, progress: [row("safe-inputs"), row("first-draft-prompt", false)] });
    expect(l.completed[paid.slug]).toEqual(["safe-inputs"]);
    expect(l.passed[paid.slug]).toEqual(["safe-inputs", "first-draft-prompt"]);
  });
  it("reads receipt numbers returned as text", () => {
    const l = buildLearner({ ...base, receipts: [{ tool_slug: "credit-brief", minutes_before: "60", minutes_after: "15", times_per_month: "8" }] });
    expect(l.receipts["credit-brief"]).toEqual({ before: 60, after: 15, perMonth: 8 });
  });
});

describe("access", () => {
  it("opens free lessons to anyone and paid lessons to owners", () => {
    const visitor = buildLearner(base);
    expect(canOpen(visitor, paid, paid.lessons[0])).toBe(true);
    expect(canOpen(visitor, paid, paid.lessons[1])).toBe(false);
    expect(canOpen(buildLearner({ ...base, enrollments: [paid.slug] }), paid, paid.lessons[1])).toBe(true);
  });
});

describe("progress", () => {
  const l = buildLearner({ ...base, enrollments: [paid.slug], progress: [row("safe-inputs"), row("first-draft-prompt")], receipts: [
    { tool_slug: "safe-inputs-card", minutes_before: 20, minutes_after: 5, times_per_month: 12 },
    { tool_slug: "credit-brief", minutes_before: 60, minutes_after: 15, times_per_month: 8 },
  ] });
  it("counts completed lessons and earned tools", () => {
    expect(completedCount(l, paid)).toBe(2);
    expect(earnedToolSlugs(l)).toEqual(["safe-inputs-card", "four-part-prompt"]);
    expect(hasFinished(l, paid)).toBe(false);
  });
  it("totals hours only for earned tools with the learner's own numbers", () => {
    // credit-brief has numbers but is not earned yet, so it is left out: (20 - 5) * 12 / 60 = 3
    expect(totalHoursSaved(l)).toBe(3);
  });
  it("resumes at the first unfinished lesson, paid course first", () => {
    expect(nextLesson(l)).toMatchObject({ index: 2, lesson: { slug: "summarize-and-verify" } });
    expect(myCourses(l).map((c) => c.slug)).toEqual([paid.slug, free.slug]);
  });
  it("ignores progress rows for lessons that no longer exist", () => {
    const stale = buildLearner({ ...base, progress: [row("removed-lesson")] });
    expect(completedCount(stale, paid)).toBe(0);
  });
  it("finishes a course only when every lesson is complete", () => {
    const all = buildLearner({ ...base, progress: free.lessons.map((x) => row(x.slug, true, free.slug)) });
    expect(hasFinished(all, free)).toBe(true);
    expect(nextLesson(all)).toBeUndefined();
  });
});

describe("demo learner", () => {
  it("resumes the sample lesson and owns the available courses", () => {
    expect(nextLesson(demoLearner)?.lesson.slug).toBe("summarize-and-verify");
    expect(demoLearner.owned).toEqual([paid.slug, free.slug]);
  });
});
