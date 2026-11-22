import Link from "next/link";
import { CheckoutSteps } from "@/components/Checkout";
import { ChoiceChips } from "@/components/Interactive";
import { Thumb } from "@/components/Thumb";
import { MiniHeader } from "@/components/TopBar";
import { ButtonLink, Icon, TickList } from "@/components/ui";
import { getCourse, totalMinutes } from "@/lib/content";

const ROLES = ["Lending", "Retail and deposits", "Operations", "Compliance and BSA", "Marketing", "Finance", "Leadership", "Other"];
const FIELDS = [
  { id: "email", label: "Work email", type: "email", placeholder: "you@yourbank.com", hint: "We email you a sign-in link each time. No password to remember." },
  { id: "name", label: "Full name", type: "text", placeholder: "As it should appear on your certificate", hint: "" },
  { id: "institution", label: "Bank or credit union", type: "text", placeholder: "Institution name", hint: "" },
];

export default function JoinPage() {
  const course = getCourse("ai-foundations-for-bankers")!;
  return (
    <>
      <MiniHeader right={<span className="flex items-center gap-2 text-[13px] text-mute"><Icon name="lock" size={15} />Secure checkout</span>} />
      <main className="wrap flex flex-col gap-8 pb-[72px] pt-10">
        <CheckoutSteps current={1} />
        <div className="flex flex-wrap items-start gap-12">
          <form className="flex min-w-0 max-w-[600px] flex-[999_1_420px] flex-col gap-[22px]">
            <div className="flex flex-col gap-2"><h1 className="text-[32px] font-bold tracking-[-0.03em]">Create your account</h1><p className="text-base text-body">Your toolkit and progress are saved here.</p></div>
            {FIELDS.map((f) => (
              <div key={f.id} className="flex flex-col gap-1.5">
                <label htmlFor={f.id} className="text-sm font-semibold">{f.label}</label>
                <input id={f.id} name={f.id} type={f.type} placeholder={f.placeholder} autoComplete={f.id === "email" ? "email" : f.id === "name" ? "name" : "organization"} className="h-[50px] rounded-[10px] border border-rule bg-white px-3.5 text-base" />
                {f.hint ? <span className="text-[13px] text-mute">{f.hint}</span> : null}
              </div>
            ))}
            <ChoiceChips label="Your role" options={ROLES} hint="We use this to suggest your first lessons." />
            <div className="flex flex-col gap-3 pt-1">
              <ButtonLink href="/welcome" className="min-h-[54px] text-base">Continue to payment<Icon name="arrow" size={16} /></ButtonLink>
              <span className="text-center text-[13px] text-mute">Payment is handled by Stripe. We never see your card number. In this demo the button skips payment.</span>
            </div>
            <p className="text-sm text-mute">Already have an account? <Link href="/hub" className="font-semibold text-acc">Log in</Link></p>
          </form>
          <aside aria-label="Order summary" className="flex min-w-0 max-w-[420px] flex-[1_1_320px] flex-col gap-[18px] rounded-2xl border border-line bg-surf p-[22px]">
            <div className="text-base font-bold">Your order</div>
            <div className="flex items-center gap-3.5">
              <div className="w-32 shrink-0"><Thumb tint={1} /></div>
              <div className="flex flex-col gap-1"><span className="text-base font-bold leading-tight">{course.title}</span><span className="text-[13px] text-mute">{course.lessons.length} lessons · about {Math.round(totalMinutes(course) / 60)} hours</span></div>
            </div>
            <TickList items={["AI coach practice in every lesson", `${course.lessons.length} tools to download and keep`, "Certificate of completion"]} />
            <div className="flex items-baseline justify-between border-t border-soft pt-4"><span className="text-[15px] font-semibold">Total today</span><span className="text-[26px] font-bold tracking-[-0.02em]">{course.price}</span></div>
            <p className="text-[13px] leading-normal text-mute">One payment. A receipt for expense claims is emailed to you.</p>
          </aside>
        </div>
      </main>
    </>
  );
}
