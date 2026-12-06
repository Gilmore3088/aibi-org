import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Icon } from "@/components/ui";
import { formatDate, verifyCertificate } from "@/lib/certificate";
import { getCourse } from "@/lib/content";

export const metadata: Metadata = { title: "Check a certificate | AI Banking Institute", robots: { index: false } };

/** Public page: confirms a certificate ID is real and shows what is printed on it. */
async function Body({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const shown = decodeURIComponent(id).slice(0, 40);
  const result = await verifyCertificate(shown);
  if (result === "unavailable") {
    return (
      <>
        <h1 className="max-w-[640px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">Certificates cannot be checked right now.</h1>
        <p className="max-w-[480px] text-[17px] text-mute">Accounts are not connected in this demo, so no certificates have been issued.</p>
      </>
    );
  }
  if (!result) {
    return (
      <>
        <span className="flex size-14 items-center justify-center rounded-full bg-rust-tint text-rust"><Icon name="x" size={26} /></span>
        <h1 className="max-w-[640px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">No certificate has this ID.</h1>
        <p className="max-w-[480px] text-[17px] text-mute">Check the ID against the certificate. It looks like AIBI-1A2B-3C4D-5E6F.</p>
        <p className="font-mono text-sm text-body">{shown}</p>
      </>
    );
  }
  const course = getCourse(result.courseSlug);
  return (
    <>
      <span className="flex size-14 items-center justify-center rounded-full bg-acc text-white"><Icon name="check" size={26} /></span>
      <h1 className="max-w-[640px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">This certificate is real.</h1>
      <dl className="grid w-full max-w-[560px] gap-4 text-left sm:grid-cols-2">
        {[["Awarded to", result.fullName], ["Course", course?.title ?? result.courseSlug], ["Completed", formatDate(result.issuedAt)], ["Certificate ID", shown.toUpperCase()]].map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1 rounded-[20px] bg-surf px-5 py-4"><dt className="text-[13px] text-mute">{label}</dt><dd className="text-[17px] font-semibold tracking-[-0.01em]">{value}</dd></div>
        ))}
      </dl>
      <p className="max-w-[480px] text-sm text-mute">Issued by AI Banking Institute for completing every lesson, each with scored practice. It is a record of course completion, not a professional licence.</p>
      {course ? <ButtonLink href={`/courses/${course.slug}`} variant="secondary">See the course</ButtonLink> : null}
    </>
  );
}

export default function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <TopBar />
      <main className="wrap flex flex-col items-center gap-6 pt-16 text-center">
        <Suspense fallback={<Loading />}><Body params={params} /></Suspense>
      </main>
      <Footer />
    </>
  );
}
