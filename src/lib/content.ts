import { z } from "zod";
import { course, playbook, registerEntry, tool } from "@/content/schema";
import type { Course, Lesson, Tool } from "@/content/schema";
import { courses as rawCourses } from "@/content/courses";
import { tools as rawTools } from "@/content/tools";
import { playbooks as rawPlaybooks } from "@/content/playbooks";
import { register as rawRegister } from "@/content/register";
import { scoreAttempt } from "./coach-demo";

// Parsing at module load means bad content fails the build, not a page view.
export const courses = z.array(course).parse(rawCourses);
export const tools = z.array(tool).parse(rawTools);
export const playbooks = z.array(playbook).parse(rawPlaybooks);
export const register = z.array(registerEntry).parse(rawRegister);

type ContentSet = { courses: Course[]; tools: Tool[]; register: { id: string }[] };

const duplicates = (values: string[]) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];

/** Checks that files point at things that exist. Returns one line per problem. */
export function findProblems(set: ContentSet): string[] {
  const problems: string[] = [];
  const toolSlugs = new Set(set.tools.map((t) => t.slug));
  const registerIds = new Set(set.register.map((r) => r.id));
  for (const d of duplicates(set.courses.map((c) => c.slug))) problems.push(`duplicate course "${d}"`);
  for (const d of duplicates(set.tools.map((t) => t.slug))) problems.push(`duplicate tool "${d}"`);
  for (const d of duplicates(set.register.map((r) => r.id))) problems.push(`duplicate register entry "${d}"`);
  for (const c of set.courses) {
    for (const d of duplicates(c.lessons.map((l) => l.slug))) problems.push(`${c.slug}: duplicate lesson "${d}"`);
    for (const l of c.lessons) {
      const at = `${c.slug}/${l.slug}`;
      if (!toolSlugs.has(l.tool)) problems.push(`${at}: unknown tool "${l.tool}"`);
      for (const id of l.body.sources) {
        if (!registerIds.has(id)) problems.push(`${at}: unknown register entry "${id}"`);
      }
      if (l.free && l.body.video.policy !== "public") problems.push(`${at}: a free lesson needs a public video (set open: true on its body)`);
      const { rubric, model, example } = l.body.practice;
      for (const d of duplicates(rubric.map((r) => r.id))) problems.push(`${at}: duplicate rubric criterion "${d}"`);
      // The model answer is shown to learners as a passing example, so it must pass.
      if (!scoreAttempt(model, rubric).every((r) => r.met)) problems.push(`${at}: the model answer does not meet its own rubric`);
      if (scoreAttempt(example, rubric).every((r) => r.met)) problems.push(`${at}: the starting example already passes, so there is nothing to practice`);
    }
  }
  return problems;
}

export const validateReferences = () => findProblems({ courses, tools, register });

const problems = validateReferences();
if (problems.length > 0) throw new Error(`Content references are broken:\n${problems.join("\n")}`);

export const getCourse = (slug: string): Course | undefined => courses.find((c) => c.slug === slug);

export function getLesson(courseSlug: string, lessonSlug: string) {
  const c = getCourse(courseSlug);
  const index = c?.lessons.findIndex((l) => l.slug === lessonSlug) ?? -1;
  if (!c || index < 0) return undefined;
  return { course: c, lesson: c.lessons[index], index, next: c.lessons[index + 1] as Lesson | undefined };
}

export const getTool = (slug: string): Tool | undefined => tools.find((t) => t.slug === slug);

export function lessonForTool(toolSlug: string) {
  for (const c of courses) {
    const index = c.lessons.findIndex((l) => l.tool === toolSlug);
    if (index >= 0) return { course: c, lesson: c.lessons[index], index };
  }
  return undefined;
}

export function modulesOf(c: Course) {
  const out: { name: string; lessons: { lesson: Lesson; n: number }[] }[] = [];
  c.lessons.forEach((lesson, i) => {
    const last = out[out.length - 1];
    if (last && last.name === lesson.module) last.lessons.push({ lesson, n: i + 1 });
    else out.push({ name: lesson.module, lessons: [{ lesson, n: i + 1 }] });
  });
  return out;
}

export const totalMinutes = (c: Course) => c.lessons.reduce((sum, l) => sum + l.minutes, 0);

export const lessonHref = (courseSlug: string, lessonSlug: string, stage: "" | "practice" | "takeaway" = "") =>
  `/learn/${courseSlug}/${lessonSlug}${stage ? `/${stage}` : ""}`;
