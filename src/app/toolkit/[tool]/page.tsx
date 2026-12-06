import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/Interactive";
import { Sources } from "@/components/Sources";
import { Footer, TopBar } from "@/components/TopBar";
import { ButtonAnchor, ButtonLink, Icon, TickList, ToolSheet } from "@/components/ui";
import { ValueReceipt } from "@/components/ValueReceipt";
import { getTool, lessonForTool, lessonHref, tools } from "@/lib/content";
import { earnedToolSlugs, requireLearner } from "@/lib/learner";
import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { redirect } from "next/navigation";

export const generateStaticParams = () => tools.map((t) => ({ tool: t.slug }));

async function Body({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const from = lessonForTool(slug);
  const base = from ? lessonHref(from.course.slug, from.lesson.slug) : "/hub";
  const learner = await requireLearner(`/toolkit/${slug}`);
  // A tool is kept by finishing its lesson. Until then, send the learner to the lesson.
  if (learner.mode === "account" && !earnedToolSlugs(learner).includes(slug)) redirect(base);
  const receipt = learner.receipts[slug];
  return (
    <>
      <TopBar learner={learner} />
      <main className="wrap flex flex-col gap-16 pt-14">
        <section className="flex flex-col items-center gap-6 text-center">
          <Link href="/hub" className="flex items-center gap-1 text-sm font-medium text-acc no-underline hover:underline"><Icon name="back" size={14} />My toolkit</Link>
          <h1 className="max-w-[720px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">{tool.title}</h1>
          <p className="max-w-[540px] text-pretty text-[19px] leading-normal text-mute">{tool.summary}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonAnchor href={`/api/tools/${slug}/download?format=docx`} download className="min-h-[52px] px-7 text-[17px]"><Icon name="download" size={16} />Word</ButtonAnchor>
            <ButtonAnchor href={`/api/tools/${slug}/download?format=pdf`} download variant="secondary" className="min-h-[52px] px-7 text-[17px]"><Icon name="download" size={16} />PDF</ButtonAnchor>
          </div>
        </section>
        <div className="mx-auto w-full max-w-[760px]"><ToolSheet tool={tool} /></div>
        <div className="mx-auto flex w-full max-w-[760px] flex-col gap-14">
          {tool.prompt ? (
            <section id="prompt" className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3"><h2 className="text-[22px] font-semibold tracking-[-0.02em]">The prompt</h2><CopyButton text={tool.prompt} /></div>
              <div className="rounded-[20px] bg-surf px-6 py-5 font-mono text-sm leading-relaxed">{tool.prompt}</div>
            </section>
          ) : null}
          {tool.checks.length > 0 ? (
            <section className="flex flex-col gap-4"><h2 className="text-[22px] font-semibold tracking-[-0.02em]">Before you use it</h2><TickList items={tool.checks} /></section>
          ) : null}
          {receipt || learner.mode === "account" ? <ValueReceipt tool={slug} initial={receipt ?? null} mode={learner.mode} /> : null}
          {from ? (
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href={`${base}/practice`} variant="secondary"><Icon name="chat" size={16} />Practice again</ButtonLink>
              <ButtonLink href={base} variant="secondary"><Icon name="play" size={14} solid />Rewatch lesson {from.index + 1}</ButtonLink>
            </div>
          ) : null}
          {from?.lesson.body ? <Sources ids={from.lesson.body.sources} /> : null}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ToolPage({ params }: { params: Promise<{ tool: string }> }) {
  return <Suspense fallback={<Loading />}><Body params={params} /></Suspense>;
}
