import Link from "next/link";
import { Suspense } from "react";
import { join } from "@/app/actions/account";
import { CheckoutSteps } from "@/components/Checkout";
import { ChoiceChips } from "@/components/Interactive";
import { MiniHeader } from "@/components/TopBar";
import { CourseCover } from "@/components/Cover";
import { Button, Icon } from "@/components/ui";
import { getCourse } from "@/lib/content";
import { redirect } from "next/navigation";
import { getLearner, isFree } from "@/lib/learner";

const ROLES = ["Lending", "Retail and deposits", "Operations", "Compliance and BSA", "Marketing", "Finance", "Leadership", "Other"];
const FIELDS = [
  { id: "email", label: "Work email", type: "email", auto: "email", max: 254 },
  { id: "name", label: "Full name", type: "text", auto: "name", max: 120 },
  { id: "institution", label: "Bank or credit union", type: "text", auto: "organization", max: 160 },
];
const ERRORS: Record<string, string> = {
  fields: "Fill in your work email, full name and institution.",
  rate: "Too many links requested. Wait a minute and try again.",
  send: "We could not send your sign-in email. Try again in a moment.",
};

async function Body({ searchParams }: { searchParams: Promise<{ course?: string; error?: string }> }) {
  const { course: slug, error } = await searchParams;
  const found = getCourse(slug ?? "");
  const course = found && found.status === "available" && !isFree(found) ? found : undefined;
  // Someone already signed in does not need this form.
  const learner = await getLearner();
  if (learner.mode === "account" && learner.userId) redirect(course ? `/api/checkout?course=${course.slug}` : "/hub");
  return (
    <>
      {course ? <CheckoutSteps current={1} /> : null}
      <h1 className="text-center text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[38px]">Create your account</h1>
      <div className="flex w-full max-w-[480px] flex-col gap-8">
        {course ? (
          <aside aria-label="Order summary" className="flex items-center gap-4 rounded-xl bg-surf p-3 pr-5">
            <div className="w-28 shrink-0"><CourseCover course={course} /></div>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-[15px] font-semibold leading-tight">{course.title}</span><span className="text-[13px] text-mute">{course.lessons.length} lessons · one payment</span></div>
            <span className="text-[22px] font-semibold tracking-[-0.02em]">{course.price}</span>
          </aside>
        ) : null}
        <form action={join} className="flex flex-col gap-5">
          <input type="hidden" name="course" value={course?.slug ?? ""} />
          {error ? <p role="alert" className="rounded-lg bg-rust-tint px-4 py-3 text-sm font-medium text-rust-deep">{ERRORS[error] ?? ERRORS.send}</p> : null}
          {FIELDS.map((f) => (
            <div key={f.id} className="flex flex-col gap-2">
              <label htmlFor={`join-${f.id}`} className="text-sm font-medium">{f.label}</label>
              <input id={`join-${f.id}`} name={f.id} type={f.type} required maxLength={f.max} autoComplete={f.auto} className="h-[52px] rounded-lg border border-soft bg-white px-4 text-[17px]" />
            </div>
          ))}
          <ChoiceChips label="Your role" options={ROLES} name="role" />
          <Button type="submit" className="mt-3 min-h-[56px] text-[17px]">{course ? "Continue to payment" : "Create free account"}</Button>
          <p className="text-center text-[13px] text-mute">We email you a sign-in link. There is no password.{course ? " Payment is handled by Stripe." : ""}</p>
        </form>
        <p className="text-center text-sm text-mute">Have an account? <Link href="/sign-in" className="font-medium text-acc no-underline hover:underline">Sign in</Link></p>
      </div>
    </>
  );
}

export default function JoinPage({ searchParams }: { searchParams: Promise<{ course?: string; error?: string }> }) {
  return (
    <>
      <MiniHeader right={<span className="flex items-center gap-2 text-[13px] text-mute"><Icon name="lock" size={15} />Secure</span>} />
      <main className="wrap flex flex-col items-center gap-10 pb-20 pt-12">
        <Suspense><Body searchParams={searchParams} /></Suspense>
      </main>
    </>
  );
}
