import { describe, expect, it } from "vitest";
import { courses, findProblems, register, tools } from "@/lib/content";
import { course, lesson, registerEntry, tool } from "./schema";

const good = courses[0].lessons[0];
const without = <T extends object>(value: T, key: string) => Object.fromEntries(Object.entries(value).filter(([k]) => k !== key));

describe("lesson schema", () => {
  it("accepts every lesson that ships", () => {
    for (const c of courses) for (const l of c.lessons) expect(lesson.safeParse(l).success).toBe(true);
  });
  it("rejects a lesson with no takeaway tool", () => {
    expect(lesson.safeParse(without(good, "tool")).success).toBe(false);
    expect(lesson.safeParse({ ...good, tool: "" }).success).toBe(false);
  });
  it("rejects a lesson with no rubric", () => {
    expect(lesson.safeParse({ ...good, body: { ...good.body, practice: { ...good.body.practice, rubric: [] } } }).success).toBe(false);
    expect(lesson.safeParse({ ...good, body: { ...good.body, practice: without(good.body.practice, "rubric") } }).success).toBe(false);
  });
  it("rejects a lesson with no video reference", () => {
    expect(lesson.safeParse({ ...good, body: without(good.body, "video") }).success).toBe(false);
    expect(lesson.safeParse(without(good, "body")).success).toBe(false);
  });
  it("rejects a slug that would make a bad address", () => {
    expect(lesson.safeParse({ ...good, slug: "Safe Inputs" }).success).toBe(false);
  });
});

describe("other schemas", () => {
  it("rejects a register entry with a malformed link", () => {
    expect(registerEntry.safeParse({ ...register[0], url: "occ.gov/bulletin" }).success).toBe(false);
  });
  it("rejects a course with an unknown status", () => {
    expect(course.safeParse({ ...courses[0], status: "draft" }).success).toBe(false);
  });
  it("fills tool defaults", () => {
    const parsed = tool.parse({ slug: "x", kind: "Template", title: "X", summary: "Y" });
    expect(parsed).toMatchObject({ prompt: null, checks: [], sections: [] });
  });
});

describe("cross-references", () => {
  const set = { courses, tools, register };
  const withLesson = (change: (l: typeof good) => typeof good) => ({ ...set, courses: [{ ...courses[0], lessons: [change(good), ...courses[0].lessons.slice(1)] }] });

  it("finds nothing wrong with the shipped content", () => {
    expect(findProblems(set)).toEqual([]);
  });
  it("reports a lesson citing a register entry that does not exist", () => {
    const problems = findProblems(withLesson((l) => ({ ...l, body: { ...l.body, sources: ["no-such-entry"] } })));
    expect(problems).toEqual([`${courses[0].slug}/${good.slug}: unknown register entry "no-such-entry"`]);
  });
  it("reports a lesson pointing at a tool that does not exist", () => {
    expect(findProblems(withLesson((l) => ({ ...l, tool: "no-such-tool" })))[0]).toContain('unknown tool "no-such-tool"');
  });
  it("reports a model answer that fails its own rubric", () => {
    const problems = findProblems(withLesson((l) => ({ ...l, body: { ...l.body, practice: { ...l.body.practice, model: "Summarize this." } } })));
    expect(problems[0]).toContain("model answer does not meet its own rubric");
  });
  it("reports duplicate lesson addresses", () => {
    const c = courses[0];
    expect(findProblems({ ...set, courses: [{ ...c, lessons: [...c.lessons, c.lessons[0]] }] })).toContain(`${c.slug}: duplicate lesson "${good.slug}"`);
  });
});
