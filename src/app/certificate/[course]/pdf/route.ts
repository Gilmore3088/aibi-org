import { getCourse } from "@/lib/content";
import { certificateFor, formatDate } from "@/lib/certificate";
import { siteUrl } from "@/lib/env";
import { getLearner, isSignedIn } from "@/lib/learner";
import { certificatePdf } from "@/lib/files/pdf";

export async function GET(_request: Request, { params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course || course.lessons.length === 0) return new Response("Not found", { status: 404 });
  const learner = await getLearner();
  if (!isSignedIn(learner)) return new Response("Sign in to download your certificate", { status: 401 });
  const certificate = await certificateFor(learner, course);
  if (!certificate) return new Response("Certificate not earned yet", { status: 403 });
  const pdf = await certificatePdf({
    learner: certificate.fullName,
    course: course.title,
    completed: certificate.issuedAt ? formatDate(certificate.issuedAt) : "[DATE]",
    id: certificate.id,
    verifyUrl: certificate.sample ? "[DOMAIN]/verify" : `${siteUrl().replace(/^https?:\/\//, "")}/verify/${certificate.id}`,
  });
  return new Response(Buffer.from(pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="certificate-${slug}.pdf"` },
  });
}
