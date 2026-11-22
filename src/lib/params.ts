import { courses } from "./content";

export const lessonParams = () => courses.flatMap((c) => c.lessons.map((l) => ({ course: c.slug, lesson: l.slug })));
