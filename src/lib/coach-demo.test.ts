import { describe, expect, it } from "vitest";
import { scoreAttempt } from "./coach-demo";
import { courses } from "./content";

const lessons = courses.flatMap((c) => c.lessons.map((l) => ({ id: `${c.slug}/${l.slug}`, body: l.body })));

describe("every lesson is complete", () => {
  it.each(lessons)("$id has a body", ({ body }) => {
    expect(body).not.toBeNull();
  });
});

describe("scoreAttempt (demo keyword check)", () => {
  it.each(lessons)("$id: the example attempt does not pass", ({ body }) => {
    const r = scoreAttempt(body!.practice.example, body!.practice.rubric);
    expect(r.some((c) => !c.met)).toBe(true);
  });
  it.each(lessons)("$id: the model answer meets every criterion", ({ body }) => {
    const r = scoreAttempt(body!.practice.model, body!.practice.rubric);
    expect(r.filter((c) => !c.met).map((c) => c.id)).toEqual([]);
  });
  it.each(lessons)("$id: the wrong-way prompt does not pass", ({ body }) => {
    const r = scoreAttempt(body!.wrong.strike, body!.practice.rubric);
    expect(r.some((c) => !c.met)).toBe(true);
  });
});
