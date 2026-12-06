import type { NextRequest } from "next/server";
import { getTool } from "@/lib/content";
import { documentDocx } from "@/lib/files/docx";
import { documentPdf, type FileDoc } from "@/lib/files/pdf";
import { earnedToolSlugs, getLearner, isSignedIn } from "@/lib/learner";

const TYPES = {
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pdf: "application/pdf",
} as const;

/** Builds a tool as a Word or PDF file. A learner can download only tools they have earned. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = getTool(slug);
  if (!tool) return new Response("Not found", { status: 404 });
  const format = request.nextUrl.searchParams.get("format") === "pdf" ? "pdf" : "docx";

  const learner = await getLearner();
  if (!isSignedIn(learner)) return new Response("Sign in to download this tool", { status: 401 });
  if (learner.mode === "account" && !earnedToolSlugs(learner).includes(slug)) return new Response("Finish the lesson to earn this tool", { status: 403 });

  const doc: FileDoc = { kind: tool.kind, title: tool.title, summary: tool.summary, prompt: tool.prompt, checks: tool.checks, sections: tool.sections };
  const file = format === "pdf" ? await documentPdf(doc) : await documentDocx(doc);
  return new Response(Buffer.from(file), {
    headers: { "Content-Type": TYPES[format], "Content-Disposition": `attachment; filename="${slug}.${format}"`, "Cache-Control": "private, no-store" },
  });
}
