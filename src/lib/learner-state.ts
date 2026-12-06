import type { Course, Lesson } from "@/content/schema";
import { courses, getCourse } from "./content";
import { demo } from "./demo";
import { hoursSavedPerMonth, type ValueInput } from "./value";

/** Everything the signed-in pages need to know about one learner. */
export type Learner = {
  /** "demo" when accounts are not connected: a fixed sample learner, nothing is saved. */
  mode: "demo" | "account";
  userId: string | null;
  email: string | null;
  firstName: string;
  fullName: string;
  initials: string;
  /** Courses the learner may open in full. */
  owned: string[];
  completed: Record<string, string[]>;
  passed: Record<string, string[]>;
  receipts: Record<string, ValueInput>;
};

export const isFree = (c: Course) => c.price === "Free";
const freeCourses = () => courses.filter((c) => c.status === "available" && isFree(c)).map((c) => c.slug);

export const demoLearner: Learner = {
  mode: "demo",
  userId: null,
  email: null,
  firstName: demo.firstName,
  fullName: demo.fullName,
  initials: demo.initials,
  owned: courses.filter((c) => c.status === "available").map((c) => c.slug),
  completed: demo.completed,
  passed: demo.completed,
  receipts: demo.receipts,
};

export const signedOut: Learner = { mode: "account", userId: null, email: null, firstName: "", fullName: "", initials: "", owned: [], completed: {}, passed: {}, receipts: {} };

export function initialsOf(name: string, email: string | null): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length > 0) return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
  return (email ?? "?").slice(0, 1).toUpperCase();
}

type ProgressRow = { course_slug: string; lesson_slug: string; practice_passed_at: string | null; completed_at: string | null };
type ReceiptRow = { tool_slug: string; minutes_before: number | string; minutes_after: number | string; times_per_month: number | string };

/** Builds a learner from database rows. Kept free of database code so it can be tested. */
export function buildLearner(input: {
  userId: string;
  email: string | null;
  fullName: string;
  enrollments: string[];
  progress: ProgressRow[];
  receipts: ReceiptRow[];
}): Learner {
  const completed: Record<string, string[]> = {};
  const passed: Record<string, string[]> = {};
  for (const row of input.progress) {
    if (row.practice_passed_at) (passed[row.course_slug] ??= []).push(row.lesson_slug);
    if (row.completed_at) (completed[row.course_slug] ??= []).push(row.lesson_slug);
  }
  const fullName = input.fullName.trim();
  return {
    mode: "account",
    userId: input.userId,
    email: input.email,
    fullName,
    firstName: fullName.split(/\s+/)[0] ?? "",
    initials: initialsOf(fullName, input.email),
    owned: [...new Set([...freeCourses(), ...input.enrollments])],
    completed,
    passed,
    receipts: Object.fromEntries(input.receipts.map((r) => [r.tool_slug, { before: Number(r.minutes_before), after: Number(r.minutes_after), perMonth: Number(r.times_per_month) }])),
  };
}

export const isSignedIn = (l: Learner) => l.mode === "demo" || l.userId !== null;
export const isComplete = (l: Learner, course: string, lesson: string) => l.completed[course]?.includes(lesson) ?? false;
export const hasPassed = (l: Learner, course: string, lesson: string) => l.passed[course]?.includes(lesson) ?? false;
export const completedCount = (l: Learner, course: Course) => course.lessons.filter((x) => isComplete(l, course.slug, x.slug)).length;
export const hasFinished = (l: Learner, course: Course) => course.lessons.length > 0 && completedCount(l, course) === course.lessons.length;

/** Free lessons are open to everyone; the rest need the course. */
export const canOpen = (l: Learner, course: Course, lesson: Lesson) => lesson.free || l.owned.includes(course.slug);

/** Tools earned: one per completed lesson. */
export function earnedToolSlugs(l: Learner): string[] {
  return [...new Set(courses.flatMap((c) => c.lessons.filter((x) => isComplete(l, c.slug, x.slug)).map((x) => x.tool)))];
}

/** Hours saved each month, from numbers the learner entered for tools they have earned. */
export function totalHoursSaved(l: Learner, toolSlugs: string[] = earnedToolSlugs(l)): number {
  return toolSlugs.reduce((sum, slug) => sum + (l.receipts[slug] ? hoursSavedPerMonth(l.receipts[slug]) : 0), 0);
}

/** Courses to list on the hub: owned or started, paid courses first. */
export function myCourses(l: Learner): Course[] {
  const slugs = new Set([...l.owned, ...Object.keys(l.completed), ...Object.keys(l.passed)]);
  return courses.filter((c) => slugs.has(c.slug) && c.lessons.length > 0).sort((a, b) => Number(isFree(a)) - Number(isFree(b)));
}

/** The lesson to resume: the first unfinished lesson of the first unfinished course. */
export function nextLesson(l: Learner): { course: Course; lesson: Lesson; index: number } | undefined {
  if (l.mode === "demo") {
    const course = getCourse(demo.currentCourse);
    const index = course?.lessons.findIndex((x) => x.slug === demo.currentLesson) ?? -1;
    if (course && index >= 0) return { course, lesson: course.lessons[index], index };
  }
  for (const course of myCourses(l)) {
    const index = course.lessons.findIndex((x) => !isComplete(l, course.slug, x.slug));
    if (index >= 0) return { course, lesson: course.lessons[index], index };
  }
  return undefined;
}
