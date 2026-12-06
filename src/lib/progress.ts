import { lessonHref } from "./content";
import { hasPassed, nextLesson, type Learner } from "./learner-state";

/**
 * Progress rules.
 * A lesson is complete when its practice is passed: that is the moment the
 * learner has earned the tool. Progress is written in one place, the database
 * function record_attempt (supabase/migrations/0003_attempts.sql), called from
 * src/lib/attempts.ts. Everything here only reads.
 */

/** Where "Resume" should take a learner: the first lesson they have not finished. */
export function resumeHref(learner: Learner): string | undefined {
  const next = nextLesson(learner);
  return next ? lessonHref(next.course.slug, next.lesson.slug) : undefined;
}

/** The furthest lesson step a learner may open: 5 (takeaway) once practice is passed, otherwise 4 (practice). */
export function reachOf(learner: Learner, course: string, lesson: string): 4 | 5 {
  return learner.mode === "demo" || hasPassed(learner, course, lesson) ? 5 : 4;
}
