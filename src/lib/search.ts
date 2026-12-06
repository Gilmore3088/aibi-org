import { courses, getTool, lessonHref, playbooks, tools } from "./content";

export type SearchHit = { type: "Lesson" | "Tool" | "Playbook"; title: string; detail: string; href: string; kind: string };

const STOP = new Set(["a", "an", "the", "to", "of", "and", "for", "my", "i", "with", "in", "on"]);
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w));

/** Demo-mode search over content files. BP-05 moves this to Postgres full-text search. */
export function search(query: string): SearchHit[] {
  const terms = words(query);
  if (terms.length === 0) return [];
  const items: SearchHit[] = [
    ...courses.flatMap((c) =>
      c.lessons.map((l) => ({ type: "Lesson" as const, title: l.title, detail: `${c.title} · ${l.minutes} min`, href: lessonHref(c.slug, l.slug), kind: getTool(l.tool)?.kind ?? "" })),
    ),
    ...tools.map((t) => ({ type: "Tool" as const, title: t.title, detail: `${t.kind} · ${t.summary}`, href: `/toolkit/${t.slug}`, kind: t.kind })),
    ...playbooks.map((p) => ({ type: "Playbook" as const, title: p.title, detail: `${p.kind} · ${p.summary}`, href: "/#playbooks", kind: p.kind })),
  ];
  return items
    .map((item) => {
      const hay = words(`${item.title} ${item.detail}`);
      const score = terms.filter((t) => hay.some((h) => h.startsWith(t) || t.startsWith(h))).length;
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);
}
