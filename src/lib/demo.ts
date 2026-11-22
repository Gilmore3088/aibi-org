/**
 * Demo learner state. There are no accounts yet (BP-04), so signed-in screens
 * read this fixed state. Numbers here are sample data, not real results.
 */
export const demo = {
  firstName: "[FIRST NAME]",
  fullName: "[LEARNER NAME]",
  initials: "AB",
  currentCourse: "ai-foundations-for-bankers",
  currentLesson: "summarize-and-verify",
  completed: {
    "ai-foundations-for-bankers": ["safe-inputs", "first-draft-prompt"],
    "your-first-hour-with-ai": ["what-is-safe", "first-prompt", "verify-it", "your-toolkit"],
  } as Record<string, string[]>,
  // minutes before, minutes after, times per month, as the learner entered them
  receipts: {
    "safe-inputs-card": { before: 20, after: 5, perMonth: 12 },
    "four-part-prompt": { before: 45, after: 15, perMonth: 9 },
    "credit-brief": { before: 60, after: 15, perMonth: 8 },
  } as Record<string, { before: number; after: number; perMonth: number }>,
};

export const isComplete = (course: string, lesson: string) => demo.completed[course]?.includes(lesson) ?? false;
export const completedCount = (course: string) => demo.completed[course]?.length ?? 0;
