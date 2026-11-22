import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import type { FileDoc } from "./pdf";

const FONT = "Calibri";
const para = (text: string, opts: { bold?: boolean; size?: number; color?: string; bullet?: boolean; after?: number } = {}) =>
  new Paragraph({
    bullet: opts.bullet ? { level: 0 } : undefined,
    spacing: { after: opts.after ?? 120 },
    children: [new TextRun({ text, bold: opts.bold, size: opts.size ?? 22, color: opts.color, font: FONT })],
  });
const heading = (text: string) =>
  new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 280, after: 100 }, children: [new TextRun({ text, bold: true, size: 26, color: "191B17", font: FONT })] });

export async function documentDocx(d: FileDoc): Promise<Buffer> {
  const body: Paragraph[] = [
    para(d.kind.toUpperCase(), { bold: true, size: 18, color: "0B5D4E", after: 60 }),
    new Paragraph({ heading: HeadingLevel.TITLE, spacing: { after: 100 }, children: [new TextRun({ text: d.title, bold: true, size: 44, color: "191B17", font: FONT })] }),
    para(d.summary, { color: "5F6058", after: 240 }),
  ];
  if (d.prompt) body.push(heading("The prompt"), para(d.prompt));
  if (d.checks && d.checks.length > 0) body.push(heading("Before you use it"), ...d.checks.map((c) => para(c, { bullet: true, after: 60 })));
  for (const s of d.sections) {
    body.push(heading(s.heading), ...s.items.map((item) => para(item, { bullet: s.items.length > 1, after: 60 })));
  }
  body.push(para("AI Banking Institute. Educational content. Not legal or compliance advice.", { size: 16, color: "5F6058", after: 0 }));
  const doc = new Document({ sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children: body }] });
  return Packer.toBuffer(doc);
}
