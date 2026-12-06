"use client";

import { useState } from "react";
import type { Course } from "@/content/schema";
import { CourseCard } from "./Cards";
import { SectionHead } from "./ui";

const ALL = "All";

/** Course grid with role filter chips. Courses marked for all roles always show. */
export function Catalog({ courses }: { courses: Course[] }) {
  const roles = [ALL, ...Array.from(new Set(courses.flatMap((c) => c.roles).filter((r) => r !== "all")))];
  const [role, setRole] = useState(ALL);
  const shown = courses.filter((c) => role === ALL || c.roles.includes("all") || c.roles.includes(role));
  return (
    <section id="courses" className="wrap flex flex-col gap-8 pt-24">
      <SectionHead
        title="Courses"
        action={
          <div role="group" aria-label="Filter courses by role" className="flex gap-2 overflow-x-auto">
            {roles.map((r) => (
              <button key={r} type="button" aria-pressed={r === role} onClick={() => setRole(r)} className={`h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 text-sm font-medium ${r === role ? "bg-ink text-white" : "bg-surf hover:bg-line"}`}>{r}</button>
            ))}
          </div>
        }
      />
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((c) => <CourseCard key={c.slug} course={c} />)}
      </div>
    </section>
  );
}
