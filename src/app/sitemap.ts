import type { MetadataRoute } from "next";
import { courses, lessonHref } from "@/lib/content";
import { env } from "@/lib/env";

/** Public pages only: home, sources, each course, and lessons anyone may preview. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const paths = [
    "/",
    "/sources",
    ...courses.map((c) => `/courses/${c.slug}`),
    ...courses.flatMap((c) => c.lessons.filter((l) => l.free).map((l) => lessonHref(c.slug, l.slug))),
  ];
  return paths.map((path) => ({ url: `${base}${path}`, changeFrequency: path === "/" ? "weekly" : "monthly", priority: path === "/" ? 1 : 0.6 }));
}
