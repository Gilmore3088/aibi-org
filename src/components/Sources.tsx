import Link from "next/link";
import { register } from "@/lib/content";

export function Sources({ ids }: { ids: string[] }) {
  const entries = register.filter((r) => ids.includes(r.id));
  return (
    <section aria-label="Sources for this lesson" className="flex flex-col gap-2 text-[13px] text-mute">
      <div className="font-semibold text-ink">Sources</div>
      <ul className="flex flex-col gap-1">
        {entries.map((e) => (
          <li key={e.id}>
            {e.title}, {e.issuer}, {e.issued}. {e.lastReviewed ? `Last reviewed ${e.lastReviewed}.` : "Not yet reviewed against the agency document."}
          </li>
        ))}
      </ul>
      <Link href="/sources" className="font-semibold text-acc">Open the source register</Link>
    </section>
  );
}
