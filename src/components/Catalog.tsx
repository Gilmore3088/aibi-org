"use client";

import { useState } from "react";
import type { Course } from "@/content/schema";
import { CourseCard } from "./Cards";

const ALL = "All";

/** Course grid with role filter chips. Courses marked for all roles always show. */
export function Catalog({ courses }: { courses: Course[] }) {
  const roles = [ALL, ...Array.from(new Set(courses.flatMap((c) => c.roles).filter((r) => r !== "all")))];
  const [role, setRole] = useState(ALL);
  const shown = courses.filter((c) => role === ALL || c.roles.includes("all") || c.roles.includes(role));
  return (
    <section id="courses" className="wrap flex flex-col gap-6 pt-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1"><h2 className="text-[28px] font-bold tracking-[-0.025em]">Courses by role</h2><p className="text-[15px] text-mute">In development. Each follows the same lesson format.</p></div>
        {
          <div role="group" aria-label="Filter courses by role" className="flex gap-2 overflow-x-auto">
            {roles.map((r) => (
              <button key={r} type="button" aria-pressed={r === role} onClick={() => setRole(r)} className={`h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 text-sm font-medium ${r === role ? "bg-ink text-white" : "bg-white ring-1 ring-inset ring-rule hover:bg-surf"}`}>{r}</button>
            ))}
          </div>
        }
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => <CourseCard key={c.slug} course={c} />)}
      </div>
    </section>
  );
}
