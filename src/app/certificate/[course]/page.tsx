import { notFound } from "next/navigation";
import { Thumb } from "@/components/Thumb";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Eyebrow, Icon } from "@/components/ui";
import { courses, getCourse } from "@/lib/content";
import { completedCount, demo } from "@/lib/demo";
import { totalHoursSaved } from "@/lib/learner";
import { formatHours } from "@/lib/value";

export const generateStaticParams = () => courses.filter((c) => c.lessons.length > 0).map((c) => ({ course: c.slug }));

export default async function CertificatePage({ params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course || course.lessons.length === 0) notFound();
  const count = course.lessons.length;
  const earned = completedCount(slug) === count;
  const next = getCourse("ai-foundations-for-bankers")!;
  const hours = totalHoursSaved(course.lessons.map((l) => l.tool));
  return (
    <>
      <TopBar signedIn />
      <main className="wrap flex flex-col gap-9 pt-10">
        <div className="flex items-start gap-4">
          <span className={`flex size-12 shrink-0 items-center justify-center rounded-full text-white ${earned ? "bg-acc" : "bg-mute"}`}><Icon name={earned ? "award" : "lock"} size={24} /></span>
          <div className="flex flex-col gap-1.5">
            <Eyebrow tone="acc">{earned ? "Course complete" : "Certificate locked"}</Eyebrow>
            <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em]">{earned ? `You finished ${course.title}` : course.title}</h1>
            <p className="text-base text-body">{earned ? `${count} lessons, ${count} tools, and a certificate you can share.` : `Finish all ${count} lessons to earn this certificate. You have completed ${completedCount(slug)}.`}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-start gap-10">
          <div className={`min-w-0 flex-[1.5_1_480px] rounded-2xl bg-poster p-5 sm:p-8 ${earned ? "" : "opacity-60"}`}>
            <div className="flex aspect-[11/8.5] border border-soft bg-white p-[6%] shadow-[0_16px_40px_rgb(25_27_23/0.14)]">
              <div className="flex flex-1 flex-col justify-between gap-4 border-2 border-ink px-[7%] py-[6%] outline outline-1 outline-offset-[5px] outline-ink">
                <div className="flex items-center gap-2.5"><span aria-hidden="true" className="flex size-[26px] items-center justify-center rounded-md bg-acc text-xs font-bold text-white">Ai</span><span className="text-sm font-bold">AI Banking Institute</span></div>
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-mute">Certificate of completion</span>
                  <span className="text-[26px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[38px]">{demo.fullName}</span>
                  <span className="text-[15px] leading-normal text-body">has completed <strong className="text-ink">{course.title}</strong>, including scored practice in every lesson.</span>
                </div>
                <div className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line pt-3.5 text-xs text-mute"><span>Completed [DATE]</span><span>Certificate ID [ID]</span><span>Verify at [DOMAIN]/verify</span></div>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-6">
            {earned ? (
              <>
                <a href={`/certificate/${slug}/pdf`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-acc px-5 text-[15px] font-semibold text-white no-underline hover:bg-acc-deep"><Icon name="download" size={16} />Download PDF</a>
                <p className="text-[13px] text-mute">The PDF uses the sample learner name until accounts are connected.</p>
                <section className="overflow-hidden rounded-[14px] border border-line">
                  <dl className="flex flex-wrap gap-4 px-5 py-[18px]">
                    {[[String(count), "lessons"], [String(count), "tools kept"]].map(([v, l]) => (
                      <div key={l} className="flex flex-[1_1_100px] flex-col-reverse gap-0.5"><dt className="text-[13px] text-mute">{l}</dt><dd className="text-[26px] font-bold tracking-[-0.03em]">{v}</dd></div>
                    ))}
                  </dl>
                  {hours > 0 ? <div className="bg-acc-tint px-5 py-3.5 text-[15px] font-bold text-acc-deep">{formatHours(hours)} hours saved each month, from sample entries</div> : null}
                </section>
              </>
            ) : null}
            {slug !== next.slug ? (
              <section className="flex flex-col gap-3.5 rounded-[14px] border border-line p-4">
                <Eyebrow>Recommended next</Eyebrow>
                <div className="flex items-center gap-3.5">
                  <div className="w-[132px] shrink-0"><Thumb tint={1} /></div>
                  <div className="flex flex-col gap-1"><span className="text-base font-bold leading-tight">{next.title}</span><span className="text-[13px] text-mute">{next.lessons.length} lessons · {next.lessons.length} more tools</span></div>
                </div>
                <ButtonLink href={`/courses/${next.slug}`} variant="secondary">View course<Icon name="arrow" size={16} /></ButtonLink>
              </section>
            ) : null}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
