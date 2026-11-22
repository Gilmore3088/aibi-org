import { z } from "zod";
import { course, playbook, registerEntry, tool } from "@/content/schema";
import type { Course, Lesson, Tool } from "@/content/schema";
import { courses as rawCourses } from "@/content/courses";
import { tools as rawTools } from "@/content/tools";
import { playbooks as rawPlaybooks } from "@/content/playbooks";
import { register as rawRegister } from "@/content/register";

// Parsing at module load means bad content fails the build, not a page view.
export const courses = z.array(course).parse(rawCourses);
export const tools = z.array(tool).parse(rawTools);
export const playbooks = z.array(playbook).parse(rawPlaybooks);
export const register = z.array(registerEntry).parse(rawRegister);

export function validateReferences(): string[] {
  const problems: string[] = [];
  const toolSlugs = new Set(tools.map((t) => t.slug));
  const registerIds = new Set(register.map((r) => r.id));
  for (const c of courses) {
    for (const l of c.lessons) {
      if (!toolSlugs.has(l.tool)) problems.push(`${c.slug}/${l.slug}: unknown tool "${l.tool}"`);
      for (const id of l.body?.sources ?? []) {
        if (!registerIds.has(id)) problems.push(`${c.slug}/${l.slug}: unknown register entry "${id}"`);
      }
    }
  }
  return problems;
}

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
