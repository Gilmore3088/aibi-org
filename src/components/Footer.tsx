import Link from "next/link";
import { courses, playbooks } from "@/lib/content";
import { Logo } from "./TopBar";

const link = "text-sm text-body no-underline hover:text-acc";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surf">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex max-w-[320px] flex-col gap-3">
          <Logo />
          <p className="text-sm leading-relaxed text-mute">Practical AI training for community banks and credit unions. One banking task per lesson, with a tool to keep.</p>
        </div>
        <nav aria-label="Courses" className="flex flex-col gap-2.5">
          <span className="text-sm font-semibold">Courses</span>
          {courses.map((c) => <Link key={c.slug} href={`/courses/${c.slug}`} className={link}>{c.title}</Link>)}
        </nav>
        <nav aria-label="Free resources" className="flex flex-col gap-2.5">
          <span className="text-sm font-semibold">Free resources</span>
          <Link href="/courses/your-first-hour-with-ai" className={link}>Free starter course</Link>
          {playbooks.map((p) => <Link key={p.slug} href="/#playbooks" className={link}>{p.title}</Link>)}
        </nav>
        <nav aria-label="About" className="flex flex-col gap-2.5">
          <span className="text-sm font-semibold">About</span>
          <Link href="/sources" className={link}>Regulatory sources</Link>
          <Link href="/#faq" className={link}>Questions</Link>
          <Link href="/sign-in" className={link}>Sign in</Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-[13px] text-mute">
          <span>AI Banking Institute</span>
          <span>Educational content. Not legal or compliance advice.</span>
        </div>
      </div>
    </footer>
  );
}
