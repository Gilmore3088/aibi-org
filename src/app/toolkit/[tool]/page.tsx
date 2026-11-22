import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/Interactive";
import { Sources } from "@/components/Sources";
import { ToolSheet } from "@/components/Thumb";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink, Eyebrow, Icon, TickList } from "@/components/ui";
import { ValueReceipt } from "@/components/ValueReceipt";
import { getTool, lessonForTool, lessonHref, tools } from "@/lib/content";
import { demo } from "@/lib/demo";

export const generateStaticParams = () => tools.map((t) => ({ tool: t.slug }));

export default async function ToolPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const from = lessonForTool(slug);
  const base = from ? lessonHref(from.course.slug, from.lesson.slug) : "/hub";
  return (
    <>
      <TopBar signedIn />
      <main className="wrap flex flex-col gap-6 pt-7">
        <nav aria-label="Breadcrumb" className="text-[13px] text-mute"><Link href="/hub" className="text-mute">My toolkit</Link> / {tool.title}</nav>
        <div className="flex flex-wrap items-start gap-10">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <ToolSheet tool={tool} />
            <div className="flex flex-wrap gap-2.5">
              <a href={`/downloads/tools/${slug}.docx`} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-acc px-5 text-[15px] font-semibold text-white no-underline hover:bg-acc-deep"><Icon name="download" size={16} />Download Word file</a>
              <a href={`/downloads/tools/${slug}.pdf`} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-rule bg-white px-5 text-[15px] font-semibold text-ink no-underline hover:bg-surf">Download PDF</a>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1.15_1_420px] flex-col gap-7">
            <div className="flex flex-col gap-2.5">
              <Eyebrow>{tool.kind}{from ? ` · from lesson ${from.index + 1}` : ""}</Eyebrow>
              <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em]">{tool.title}</h1>
              <p className="text-base leading-normal text-body">{tool.summary}</p>
            </div>
            {tool.prompt ? (
              <section id="prompt" className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-3"><h2 className="text-base font-bold">The prompt</h2><CopyButton text={tool.prompt} /></div>
                <div className="rounded-xl border border-line bg-surf px-5 py-[18px] font-mono text-sm leading-relaxed">{tool.prompt}</div>
              </section>
            ) : null}
            {tool.checks.length > 0 ? (
              <section className="flex flex-col gap-3"><h2 className="text-base font-bold">Before you use it</h2><TickList items={tool.checks} /></section>
            ) : null}
            {demo.receipts[slug] ? <ValueReceipt initial={demo.receipts[slug]} /> : null}
            {from ? (
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href={`${base}/practice`} variant="secondary"><Icon name="chat" size={16} />Practice again with the coach</ButtonLink>
                <ButtonLink href={base} variant="secondary"><Icon name="play" size={14} solid />Rewatch lesson {from.index + 1}</ButtonLink>
              </div>
            ) : null}
            {from?.lesson.body ? <Sources ids={from.lesson.body.sources} /> : null}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
