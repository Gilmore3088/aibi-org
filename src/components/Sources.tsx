import Link from "next/link";
import { register } from "@/lib/content";

export function Sources({ ids }: { ids: string[] }) {
  const entries = register.filter((r) => ids.includes(r.id));
  if (entries.length === 0) {
    return <p className="text-[13px] text-mute">This lesson makes no regulatory claims. Follow your institution&apos;s own policies.</p>;
  }
  return (
    <section aria-label="Related guidance" className="flex flex-col gap-2 text-[13px] text-mute">
      <div className="font-semibold text-ink">Related guidance</div>
      <ul className="flex flex-col gap-1">
        {entries.map((e) => (
          <li key={e.id}>
            {e.title}. {e.issuer}, {e.issued}. {e.lastReviewed ? `Last reviewed ${e.lastReviewed}.` : "Not yet reviewed."}
          </li>
        ))}
      </ul>
      <Link href="/sources" className="font-semibold text-acc">Open the source register</Link>
    </section>
  );
}
