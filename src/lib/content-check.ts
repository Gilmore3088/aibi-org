import type { Course, Tool } from "@/content/schema";

export type ContentReport = { errors: string[]; launch: string[] };

const minutesOf = (duration: string) => {
  const [m, s] = duration.split(":").map(Number);
  return Number.isFinite(m) && Number.isFinite(s) ? m + s / 60 : Number.NaN;
};

/**
 * Confirms every lesson is complete.
 * errors: something is missing from the written lesson. These fail the build.
 * launch: what still stands between this lesson and launch (recorded video, transcript, real price).
 */
export function checkContent(courses: Course[], tools: Tool[]): ContentReport {
  const errors: string[] = [];
  const launch: string[] = [];
  const seenBodies = new Set<string>();
  for (const c of courses) {
    if (c.status !== "available") continue;
    if (/\[.*\]/.test(c.price)) launch.push(`${c.slug}: the price is still a placeholder (${c.price})`);
    if (c.lessons.length === 0) errors.push(`${c.slug}: an available course needs lessons`);
    for (const l of c.lessons) {
      const at = `${c.slug}/${l.slug}`;
      const b = l.body;
      const tool = tools.find((t) => t.slug === l.tool);
      const need = (ok: boolean, message: string) => { if (!ok) errors.push(`${at}: ${message}`); };

      need(b.summary.length >= 20, "summary is missing or too short");
      need(b.wrong.points.length >= 2, "the wrong way needs at least two points");
      need(b.right.points.length >= 2, "the right way needs at least two points");
      need(b.right.highlights.every((h) => b.right.prompt.includes(h)), "every highlight must appear in the right-way prompt");
      need(b.practice.rubric.length >= 2 && b.practice.rubric.length <= 4, "practice needs two to four criteria");
      need(b.practice.rubric.every((r) => r.hint.length >= 15), "every criterion needs a hint that says what is missing");
      need(b.practice.sample.pages.length >= 1, "practice needs a sample document");
      need(/fictional|from this course/i.test(b.practice.sample.meta), 'the sample must be labelled fictional (or "from this course") in its description');
      need(b.questions.length >= 2, "at least two answered questions");
      need(Boolean(tool), "its takeaway tool does not exist");
      if (tool) {
        need(tool.checks.length >= 2, "the tool needs at least two before-you-use-it checks");
        need(Boolean(tool.prompt) || tool.sections.length > 0, "the tool needs a prompt or sections");
      }
      const video = minutesOf(b.video.duration);
      need(Number.isFinite(video) && video > 0 && video < l.minutes, "video length must be shorter than the lesson's total minutes");

      // A lesson body shared by two courses is one recording; report it once.
      const recording = `${b.summary}|${b.right.prompt}`;
      if (!seenBodies.has(recording)) {
        seenBodies.add(recording);
        if (!b.video.muxPlaybackId) launch.push(`${at}: video not recorded (no muxPlaybackId)`);
        else if (b.video.transcript.length === 0) launch.push(`${at}: video has no transcript`);
      }
    }
  }
  return { errors, launch };
}
