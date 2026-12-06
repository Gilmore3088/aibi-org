import { notFound } from "next/navigation";
import { CourseCard } from "@/components/Cards";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonAnchor, ButtonLink, Icon } from "@/components/ui";
import { courses, getCourse } from "@/lib/content";
import { certificateFor, formatDate } from "@/lib/certificate";
import { siteUrl } from "@/lib/env";
import { completedCount, requireLearner, totalHoursSaved } from "@/lib/learner";
import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { formatHours } from "@/lib/value";

export const generateStaticParams = () => courses.filter((c) => c.lessons.length > 0).map((c) => ({ course: c.slug }));

async function Body({ params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course || course.lessons.length === 0) notFound();
  const count = course.lessons.length;
  const learner = await requireLearner(`/certificate/${slug}`);
  const done = completedCount(learner, course);
  const certificate = await certificateFor(learner, course);
  const earned = certificate !== null;
  const host = siteUrl().replace(/^https?:\/\//, "");
  const next = getCourse("ai-foundations-for-bankers")!;
  const hours = totalHoursSaved(learner, course.lessons.map((l) => l.tool));
  const stats = [[String(count), "lessons"], [String(count), "tools kept"], ...(hours > 0 ? [[formatHours(hours), "hours saved a month"]] : [])];
  return (
    <>
      <TopBar learner={learner} />
      <main className="wrap flex flex-col items-center gap-12 pt-14">
        <section className="flex flex-col items-center gap-5 text-center">
          <span className={`flex size-14 items-center justify-center rounded-full text-white ${earned ? "bg-acc" : "bg-mute"}`}><Icon name={earned ? "award" : "lock"} size={26} /></span>
          <h1 className="max-w-[720px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">{earned ? "Course complete." : "Not earned yet."}</h1>
          <p className="text-[19px] text-mute">{earned ? course.title : `${done} of ${count} lessons done in ${course.title}.`}</p>
          {earned ? (
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonAnchor href={`/certificate/${slug}/pdf`} className="min-h-[52px] px-7 text-[17px]"><Icon name="download" size={16} />Download PDF</ButtonAnchor>
              {certificate && !certificate.sample ? <ButtonLink href={`/verify/${certificate.id}`} variant="secondary" className="min-h-[52px] px-7 text-[17px]">Public check page</ButtonLink> : null}
            </div>
          ) : <ButtonLink href="/hub" className="min-h-[52px] px-7 text-[17px]">Keep going</ButtonLink>}
        </section>

        <div className={`w-full max-w-[880px] rounded-[28px] bg-surf p-5 sm:p-12 ${earned ? "" : "grayscale"}`}>
          <div className="flex aspect-[11/8.5] flex-col justify-between gap-4 rounded-lg bg-white px-[8%] py-[7%] shadow-sheet">
            <div className="flex items-center gap-2.5"><span aria-hidden="true" className="flex size-[26px] items-center justify-center rounded-md bg-acc text-xs font-bold text-white">Ai</span><span className="text-sm font-semibold">AI Banking Institute</span></div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium text-mute">Certificate of completion</span>
              <span className="text-[28px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[44px]">{certificate?.fullName ?? (learner.fullName || learner.email)}</span>
              <span className="text-[15px] leading-normal text-body">{course.title}</span>
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line pt-4 text-xs text-mute"><span>Completed {certificate?.issuedAt ? formatDate(certificate.issuedAt) : "[DATE]"}</span><span>ID {certificate?.id ?? "[ID]"}</span><span>{certificate && !certificate.sample ? `${host}/verify/${certificate.id}` : "[DOMAIN]/verify"}</span></div>
          </div>
        </div>

        {earned ? (
          <dl className={`grid w-full max-w-[880px] gap-4 ${stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {stats.map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse items-center gap-1 rounded-[24px] bg-surf px-6 py-9 text-center">
                <dt className="text-[15px] text-mute">{l}</dt><dd className="text-[44px] font-semibold leading-none tracking-[-0.04em]">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {certificate?.sample ? <p className="-mt-6 text-center text-[13px] text-mute">Sample learner. The PDF uses a sample name until accounts are connected.</p> : null}

        {slug !== next.slug ? (
          <section className="flex w-full max-w-[420px] flex-col gap-5 pt-8">
            <h2 className="text-center text-[28px] font-semibold tracking-[-0.03em]">Next</h2>
            <CourseCard course={next} />
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}

export default function CertificatePage({ params }: { params: Promise<{ course: string }> }) {
  return <Suspense fallback={<Loading />}><Body params={params} /></Suspense>;
}
