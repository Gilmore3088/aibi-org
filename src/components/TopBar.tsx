import Link from "next/link";
import { demo } from "@/lib/demo";
import { ButtonLink, Icon } from "./ui";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
      <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-[7px] bg-acc text-[13px] font-bold text-white">Ai</span>
      <span className="text-[17px] font-bold tracking-[-0.02em]">AI Banking Institute</span>
    </Link>
  );
}

export function TopBar({ signedIn = false }: { signedIn?: boolean }) {
  const link = "text-sm font-medium text-ink no-underline hover:text-acc";
  return (
    <header className="border-b border-line bg-white">
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3 px-5 py-3 md:px-7">
        <Logo />
        <form action="/search" role="search" className="flex h-[42px] min-w-0 max-w-[520px] flex-[1_1_240px] items-center gap-2.5 rounded-full border border-line bg-surf px-4">
          <Icon name="search" size={17} className="text-mute" />
          <label htmlFor="q" className="sr-only">Search lessons, tools and playbooks</label>
          <input id="q" name="q" type="search" placeholder="Search lessons, tools and playbooks" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-mute" />
        </form>
        <nav aria-label="Main" className="ml-auto flex flex-wrap items-center gap-6">
          {signedIn ? (
            <>
              <Link href="/" className={link}>Browse</Link>
              <Link href="/hub" className={link}>My toolkit</Link>
              <span role="img" aria-label="Account" className="flex size-9 items-center justify-center rounded-full bg-acc text-[13px] font-semibold text-white">{demo.initials}</span>
            </>
          ) : (
            <>
              <Link href="/#courses" className={link}>Courses</Link>
              <Link href="/#playbooks" className={link}>Free playbooks</Link>
              <Link href="/hub" className={link}>Log in</Link>
              <ButtonLink href="/join" variant="dark" className="min-h-10 px-4 text-sm">Join free</ButtonLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function MiniHeader({ right }: { right: React.ReactNode }) {
  return (
    <header className="border-b border-line bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-3.5"><Logo />{right}</div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="wrap flex flex-wrap justify-between gap-3 py-6 text-[13px] text-mute">
        <span>AI Banking Institute</span>
        <span>Educational content. Not legal or compliance advice.</span>
      </div>
    </footer>
  );
}
