"use client";

import { useState } from "react";
import type { Course } from "@/content/schema";
import { CourseCard } from "./Cards";
import { SectionHead } from "./ui";

const ALL = "All roles";

/** Course grid with role filter chips. Courses marked for all roles always show. */
export function Catalog({ courses }: { courses: Course[] }) {
  const roles = [ALL, ...Array.from(new Set(courses.flatMap((c) => c.roles).filter((r) => r !== "all")))];
  const [role, setRole] = useState(ALL);
  const shown = courses.filter((c) => role === ALL || c.roles.includes("all") || c.roles.includes(role));
  return (
    <section id="courses" className="wrap flex flex-col gap-6 pt-16">
      <SectionHead title="Courses" sub="Pay once per course. Keep every tool you make." />
      <div role="group" aria-label="Filter courses by role" className="flex gap-2.5 overflow-x-auto pb-1">
        {roles.map((r) => (
          <button key={r} type="button" aria-pressed={r === role} onClick={() => setRole(r)} className={`h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 text-sm font-medium ${r === role ? "border-ink bg-ink text-white" : "border-soft bg-white hover:bg-surf"}`}>{r}</button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((c) => <CourseCard key={c.slug} course={c} tint={courses.indexOf(c) + 1} />)}
      </div>
    </section>
  );
}
