import { describe, expect, it } from "vitest";
import { courses, tools } from "./content";
import { checkContent } from "./content-check";

const available = courses.filter((c) => c.status === "available");
const lessons = available.flatMap((c) => c.lessons);
const first = courses[0];
const withLesson = (change: (l: (typeof first.lessons)[number]) => (typeof first.lessons)[number]) => [{ ...first, lessons: [change(first.lessons[0])] }];

describe("content check", () => {
  it("all 14 launch lessons are complete in writing", () => {
    expect(lessons).toHaveLength(14);
    expect(checkContent(courses, tools).errors).toEqual([]);
  });

  it("lists what still blocks launch: each unrecorded video once, and the placeholder price", () => {
    const { launch } = checkContent(courses, tools);
    // Ten distinct lesson bodies (the free course reuses four of them), none recorded yet.
    expect(launch.filter((l) => l.includes("video not recorded"))).toHaveLength(10);
    expect(launch.some((l) => l.includes("price is still a placeholder"))).toBe(true);
  });

  it("reports a recorded video that has no transcript", () => {
    const { launch } = checkContent(withLesson((l) => ({ ...l, body: { ...l.body, video: { ...l.body.video, muxPlaybackId: "abc" } } })), tools);
    expect(launch).toContain(`${first.slug}/${first.lessons[0].slug}: video has no transcript`);
  });

  it("is satisfied once the video and transcript exist", () => {
    const { launch } = checkContent(withLesson((l) => ({ ...l, body: { ...l.body, video: { ...l.body.video, muxPlaybackId: "abc", transcript: ["Hello."] } } })), tools);
    expect(launch.filter((x) => x.includes("video"))).toEqual([]);
  });

  it("fails a lesson with a thin wrong way, an unlabelled sample, or a highlight that is not in the prompt", () => {
    const thin = checkContent(withLesson((l) => ({ ...l, body: { ...l.body, wrong: { ...l.body.wrong, points: ["Only one."] } } })), tools).errors;
    expect(thin[0]).toContain("wrong way needs at least two points");
    const unlabelled = checkContent(withLesson((l) => ({ ...l, body: { ...l.body, practice: { ...l.body.practice, sample: { ...l.body.practice.sample, meta: "2 pages" } } } })), tools).errors;
    expect(unlabelled[0]).toContain("labelled fictional");
    const stray = checkContent(withLesson((l) => ({ ...l, body: { ...l.body, right: { ...l.body.right, highlights: ["not in the prompt"] } } })), tools).errors;
    expect(stray[0]).toContain("highlight must appear");
  });

  it("fails a lesson whose video is longer than the lesson", () => {
    expect(checkContent(withLesson((l) => ({ ...l, minutes: 3 })), tools).errors[0]).toContain("video length");
  });

  it("uses no real-looking business names in samples", () => {
    for (const l of lessons) expect(JSON.stringify(l.body.practice.sample)).not.toMatch(/Harbor Street/);
  });
});
