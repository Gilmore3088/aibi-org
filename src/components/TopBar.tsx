import Link from "next/link";
import { useId } from "react";
import { signOut } from "@/app/actions/account";
import { isSignedIn, type Learner } from "@/lib/learner-state";
import { ButtonLink, Icon } from "./ui";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
      <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-[7px] bg-acc text-[13px] font-bold text-white">Ai</span>
      <span className="text-[17px] font-bold tracking-[-0.02em]">AI Banking Institute</span>
    </Link>
  );
}

/** Pass the learner on signed-in pages; leave it out on public pages. */
export function TopBar({ learner }: { learner?: Learner }) {
  const signedIn = learner ? isSignedIn(learner) : false;
  const searchId = useId();
  const link = "text-sm font-medium text-ink no-underline hover:text-acc";
  return (
    <header className="border-b border-line bg-white">
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3 px-5 py-3 md:px-7">
        <Logo />
        <form action="/search" role="search" className="flex h-12 min-w-0 max-w-[520px] flex-[1_1_240px] items-center gap-2.5 rounded-full border border-line bg-surf px-4">
          <Icon name="search" size={17} className="text-mute" />
          <label htmlFor={searchId} className="sr-only">Search lessons, tools and playbooks</label>
          <input id={searchId} name="q" type="search" placeholder="Search lessons, tools and playbooks" className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-mute" />
        </form>
        <nav aria-label="Main" className="ml-auto flex flex-wrap items-center gap-6">
          {signedIn ? (
            <>
              <Link href="/" className={link}>Browse</Link>
              <Link href="/hub" className={link}>My toolkit</Link>
              {learner?.mode === "account" ? <form action={signOut}><button type="submit" className={`${link} min-h-11 cursor-pointer`}>Sign out</button></form> : null}
              <span role="img" aria-label="Account" className="flex size-9 items-center justify-center rounded-full bg-acc text-[13px] font-semibold text-white">{learner?.initials}</span>
            </>
          ) : (
            <>
              <Link href="/#courses" className={link}>Courses</Link>
              <Link href="/#playbooks" className={link}>Free playbooks</Link>
              <Link href="/hub" prefetch={false} className={link}>Log in</Link>
              <ButtonLink href="/join" variant="dark" className="min-h-11 px-5 text-sm">Join free</ButtonLink>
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

export { Footer } from "./Footer";
