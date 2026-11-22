import { z } from "zod";

export const registerEntry = z.object({
  id: z.string(),
  title: z.string(),
  issuer: z.string(),
  issued: z.string(),
  status: z.enum(["in force", "proposed", "resource"]),
  url: z.string().url().nullable(),
  // null means not yet checked against the agency's own page
  lastReviewed: z.string().nullable(),
  note: z.string().default(""),
});

export const rubricCriterion = z.object({
  id: z.string(),
  title: z.string(),
  hint: z.string(),
  // Demo-mode check only: each inner list is a set of alternatives, all sets must match.
  signals: z.array(z.array(z.string()).min(1)).min(1),
});

export const lessonBody = z.object({
  summary: z.string(),
  video: z.object({
    muxPlaybackId: z.string().nullable(),
    duration: z.string(),
    chapters: z.array(z.object({ label: z.string(), time: z.string() })).length(5),
  }),
  wrong: z.object({ strike: z.string(), rest: z.string(), points: z.array(z.string()).min(1) }),
  right: z.object({ prompt: z.string(), highlights: z.array(z.string()), points: z.array(z.string()).min(1) }),
  practice: z.object({
    instruction: z.string(),
    example: z.string(),
    // A request that meets every criterion; offered after two failed attempts.
    model: z.string(),
    rubric: z.array(rubricCriterion).min(1),
    sample: z.object({
      title: z.string(),
      meta: z.string(),
      pages: z.array(
        z.object({
          n: z.number(),
          section: z.string(),
          heading: z.string(),
          head: z.array(z.string()),
          rows: z.array(z.array(z.string())),
          note: z.string(),
        }),
      ).min(1),
    }),
  }),
  questions: z.array(z.object({ q: z.string(), a: z.string() })),
  // Register entries this lesson relies on. Empty when the lesson makes no regulatory claim.
  sources: z.array(z.string()),
});

export const lesson = z.object({
  slug: z.string(),
  title: z.string(),
  minutes: z.number().int().positive(),
  module: z.string(),
  cover: z.string(),
  tool: z.string(),
  free: z.boolean().default(false),
  body: lessonBody.nullable().default(null),
});

export const course = z.object({
  slug: z.string(),
  title: z.string(),
  kind: z.string(),
  summary: z.string(),
  blurb: z.string(),
  level: z.string(),
  cover: z.string(),
  price: z.string(),
  status: z.enum(["available", "soon"]),
  roles: z.array(z.string()),
  lessons: z.array(lesson),
});

export const section = z.object({ heading: z.string(), items: z.array(z.string()).min(1) });

export const tool = z.object({
  slug: z.string(),
  kind: z.string(),
  title: z.string(),
  summary: z.string(),
  prompt: z.string().nullable().default(null),
  checks: z.array(z.string()).default([]),
  sections: z.array(section).default([]),
});

export const playbook = z.object({
  slug: z.string(),
  kind: z.string(),
  title: z.string(),
  summary: z.string(),
  intro: z.string(),
  sections: z.array(section).min(1),
});

export type RegisterEntry = z.infer<typeof registerEntry>;
export type Lesson = z.infer<typeof lesson>;
export type LessonBody = z.infer<typeof lessonBody>;
export type Course = z.infer<typeof course>;
export type Tool = z.infer<typeof tool>;
export type Playbook = z.infer<typeof playbook>;
export type Section = z.infer<typeof section>;
export type RubricCriterion = z.infer<typeof rubricCriterion>;
