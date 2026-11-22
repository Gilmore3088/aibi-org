import { getCourse } from "@/lib/content";
import { completedCount, demo } from "@/lib/demo";
import { certificatePdf } from "@/lib/files/pdf";

export async function GET(_request: Request, { params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course || course.lessons.length === 0) return new Response("Not found", { status: 404 });
  // Demo rule: issue only when the sample learner has finished every lesson. BP-12 checks the real learner.
  if (completedCount(slug) !== course.lessons.length) return new Response("Certificate not earned yet", { status: 403 });
  const pdf = await certificatePdf({ learner: demo.fullName, course: course.title, completed: "[DATE]", id: "[ID]" });
  return new Response(Buffer.from(pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="certificate-${slug}.pdf"` },
  });
}
