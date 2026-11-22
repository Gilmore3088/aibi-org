import { describe, expect, it } from "vitest";
import { scoreAttempt } from "./coach-demo";
import { getLesson } from "./content";

const body = getLesson("ai-foundations-for-bankers", "summarize-and-verify")!.lesson.body!;
const rubric = body.practice.rubric;

describe("scoreAttempt (demo keyword check)", () => {
  it("scores the example first attempt as two of three", () => {
    const r = scoreAttempt(body.practice.example, rubric);
    expect(r.filter((c) => c.met).map((c) => c.id)).toEqual(["deidentified", "structure"]);
  });
  it("passes when page references are requested", () => {
    const r = scoreAttempt(`${body.practice.example} Put the page number beside every figure.`, rubric);
    expect(r.every((c) => c.met)).toBe(true);
  });
  it("fails everything for the wrong-way prompt", () => {
    expect(scoreAttempt("Summarize this.", rubric).some((c) => c.met)).toBe(false);
  });
});
