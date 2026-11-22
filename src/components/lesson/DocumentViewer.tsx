"use client";

import { useState } from "react";
import type { LessonBody } from "@/content/schema";
import { Button, Icon, Tag } from "../ui";

type Sample = LessonBody["practice"]["sample"];

export function DocumentViewer({ sample }: { sample: Sample }) {
  const [index, setIndex] = useState(Math.min(1, sample.pages.length - 1));
  const page = sample.pages[index];
  return (
    <section aria-label="Sample document" className="overflow-hidden rounded-[14px] border border-line">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 border-b border-line bg-surf px-4 py-3">
        <Icon name="doc" size={18} className="text-acc" />
        <span className="text-sm font-bold">{sample.title}</span>
        <Tag tone="rust">Fictional data</Tag>
        <span className="ml-auto flex items-center gap-2.5 text-[13px] text-mute">
          <Button variant="secondary" className="min-h-11 px-3 text-[13px]" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</Button>
          <span aria-live="polite">Page {page.n}</span>
          <Button variant="secondary" className="min-h-11 px-3 text-[13px]" disabled={index === sample.pages.length - 1} onClick={() => setIndex(index + 1)}>Next</Button>
        </span>
      </div>
      <div className="flex bg-poster">
        <div className="hidden shrink-0 flex-col gap-3 border-r border-line px-3.5 py-5 sm:flex">
          {sample.pages.map((p, i) => (
            <button key={p.n} type="button" aria-label={`Go to page ${p.n}`} aria-current={i === index ? "page" : undefined} onClick={() => setIndex(i)} className={`flex cursor-pointer flex-col items-center gap-1 text-[11px] ${i === index ? "font-bold text-ink" : "text-mute"}`}>
              <span className={`block h-[58px] w-[46px] rounded bg-white ${i === index ? "border-2 border-acc" : "border border-soft"}`} />
              {p.n}
            </button>
          ))}
        </div>
        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="flex flex-col gap-[18px] rounded-md bg-white px-5 py-7 shadow-[0_8px_24px_rgb(25_27_23/0.10)] sm:px-9 sm:py-8">
            <div className="flex justify-between gap-3 text-xs text-mute"><span>{page.section}</span><span>p. {page.n}</span></div>
            <div className="text-xl font-bold tracking-[-0.015em]">{page.heading}</div>
            <div role="region" aria-label="Page table" tabIndex={0} className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>{page.head.map((h, i) => <th key={i} scope="col" className={`border-b border-line px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.04em] text-mute ${i === 0 ? "text-left" : "text-right"}`}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {page.rows.map((row) => (
                    <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="border-b border-line px-3 py-2.5 text-left font-normal">{cell}</th> : <td key={i} className="border-b border-line px-3 py-2.5 text-right tabular-nums">{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="text-[13px] leading-normal text-mute">{page.note}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
