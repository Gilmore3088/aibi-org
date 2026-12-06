import Link from "next/link";
import { Suspense } from "react";
import { signIn } from "@/app/actions/account";
import { MiniHeader } from "@/components/TopBar";
import { Button, ButtonLink, Icon } from "@/components/ui";
import { safeNext } from "@/lib/auth-paths";
import { features } from "@/lib/env";

const ERRORS: Record<string, string> = {
  email: "Enter a valid email address.",
  link: "That sign-in link has expired or was already used. Enter your email for a new one.",
  rate: "Too many links requested. Wait a minute and try again.",
  send: "We could not send the email. Try again in a moment.",
};

async function Body({ searchParams }: { searchParams: Promise<{ next?: string; sent?: string; error?: string }> }) {
  const { next, sent, error } = await searchParams;
  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center gap-5 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={26} /></span>
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[48px]">Check your email.</h1>
        <p className="max-w-[420px] text-[17px] text-mute">We sent a sign-in link to <span className="font-medium text-ink">{sent}</span>. It works once and expires in an hour.</p>
        <Link href="/sign-in" className="text-[15px] font-medium text-acc no-underline hover:underline">Use a different email</Link>
      </div>
    );
  }
  return (
    <>
      <h1 className="text-center text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[48px]">Sign in</h1>
      {features().accounts ? (
        <form action={signIn} className="flex w-full max-w-[420px] flex-col gap-5">
          <input type="hidden" name="next" value={safeNext(next)} />
          <div className="flex flex-col gap-2">
            <label htmlFor="sign-in-email" className="text-sm font-medium">Work email</label>
            <input id="sign-in-email" name="email" type="email" required autoComplete="email" aria-invalid={Boolean(error)} aria-describedby={error ? "sign-in-error" : "sign-in-help"} className="h-[52px] rounded-[14px] border border-soft bg-white px-4 text-[17px]" />
            {error ? <p id="sign-in-error" role="alert" className="text-sm font-medium text-rust-deep">{ERRORS[error] ?? ERRORS.send}</p> : <p id="sign-in-help" className="text-[13px] text-mute">We email you a link. There is no password.</p>}
          </div>
          <Button type="submit" className="min-h-[56px] text-[17px]">Email me a link</Button>
          <p className="text-center text-sm text-mute">New here? <Link href="/join" className="font-medium text-acc no-underline hover:underline">Create an account</Link></p>
        </form>
      ) : (
        <div className="flex max-w-[420px] flex-col items-center gap-5 text-center">
          <p className="text-[17px] text-mute">Accounts are not connected in this demo. You can look around as the sample learner.</p>
          <ButtonLink href="/hub" className="min-h-[52px] px-7 text-[17px]">Open the sample hub</ButtonLink>
        </div>
      )}
    </>
  );
}

export default function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string; sent?: string; error?: string }> }) {
  return (
    <>
      <MiniHeader right={<Link href="/" className="text-sm font-medium text-acc no-underline hover:underline">Home</Link>} />
      <main className="wrap flex flex-col items-center gap-10 pb-20 pt-16">
        <Suspense><Body searchParams={searchParams} /></Suspense>
      </main>
    </>
  );
}
