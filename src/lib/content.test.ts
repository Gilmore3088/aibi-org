import { describe, expect, it } from "vitest";
import { courses, getLesson, modulesOf, validateReferences } from "./content";

describe("content", () => {
  it("has no broken references", () => {
    expect(validateReferences()).toEqual([]);
  });
  it("gives the paid course ten lessons and the free course four", () => {
    expect(getLesson("ai-foundations-for-bankers", "safe-inputs")?.course.lessons).toHaveLength(10);
    expect(courses.find((c) => c.slug === "your-first-hour-with-ai")?.lessons).toHaveLength(4);
  });
  it("groups lessons into modules in order", () => {
    const c = courses[0];
    expect(modulesOf(c).map((m) => m.lessons.length)).toEqual([2, 5, 3]);
  });
});
