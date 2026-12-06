import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { Section } from "@/content/schema";

const INK = rgb(0.098, 0.106, 0.09);
const MUTE = rgb(0.37, 0.376, 0.345);
const ACC = rgb(0.043, 0.365, 0.306);
const LINE = rgb(0.89, 0.875, 0.827);
const W = 612;
const H = 792;
const M = 64;
const FOOT = "AI Banking Institute  |  Educational content. Not legal or compliance advice.";

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** A simple document writer: wrapped text with automatic page breaks. */
async function writer() {
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page: PDFPage = doc.addPage([W, H]);
  let y = H - M;
  const footer = (p: PDFPage) => p.drawText(FOOT, { x: M, y: 36, size: 8, font: regular, color: MUTE });
  footer(page);
  const room = (need: number) => {
    if (y - need < 64) {
      page = doc.addPage([W, H]);
      footer(page);
      y = H - M;
    }
  };
  const text = (value: string, opts: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; indent?: number; gap?: number } = {}) => {
    const { size = 10.5, font = regular, color = INK, indent = 0, gap = 6 } = opts;
    for (const line of wrap(value, font, size, W - 2 * M - indent)) {
      room(size * 1.45);
      page.drawText(line, { x: M + indent, y: y - size, size, font, color });
      y -= size * 1.45;
    }
    y -= gap;
  };
  const rule = () => {
    room(14);
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.75, color: LINE });
    y -= 14;
  };
  return { doc, regular, bold, text, rule, space: (n: number) => (y -= n) };
}

export type FileDoc = { kind: string; title: string; summary: string; prompt?: string | null; checks?: string[]; sections: Section[] };

export async function documentPdf(d: FileDoc): Promise<Uint8Array> {
  const w = await writer();
  w.text(d.kind.toUpperCase(), { size: 8.5, font: w.bold, color: ACC, gap: 4 });
  w.text(d.title, { size: 22, font: w.bold, gap: 6 });
  w.text(d.summary, { size: 11, color: MUTE, gap: 10 });
  w.rule();
  if (d.prompt) {
    w.text("The prompt", { size: 12.5, font: w.bold, gap: 4 });
    w.text(d.prompt, { indent: 12, gap: 12 });
  }
  if (d.checks && d.checks.length > 0) {
    w.text("Before you use it", { size: 12.5, font: w.bold, gap: 4 });
    d.checks.forEach((c) => w.text(`-  ${c}`, { indent: 12, gap: 2 }));
    w.space(10);
  }
  for (const s of d.sections) {
    w.text(s.heading, { size: 12.5, font: w.bold, gap: 4 });
    s.items.forEach((item) => w.text(s.items.length > 1 ? `-  ${item}` : item, { indent: 12, gap: 2 }));
    w.space(10);
  }
  return w.doc.save();
}

export async function certificatePdf(c: { learner: string; course: string; completed: string; id: string; verifyUrl?: string }): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const page = doc.addPage([792, 612]);
  page.drawRectangle({ x: 36, y: 36, width: 720, height: 540, borderColor: INK, borderWidth: 2 });
  page.drawRectangle({ x: 44, y: 44, width: 704, height: 524, borderColor: INK, borderWidth: 0.75 });
  page.drawText("AI Banking Institute", { x: 84, y: 500, size: 14, font: bold, color: INK });
  page.drawText("CERTIFICATE OF COMPLETION", { x: 84, y: 400, size: 11, font: bold, color: MUTE });
  page.drawText(c.learner, { x: 84, y: 350, size: 38, font: bold, color: INK });
  page.drawText("has completed", { x: 84, y: 310, size: 13, font: regular, color: MUTE });
  page.drawText(c.course, { x: 84, y: 284, size: 18, font: bold, color: ACC });
  page.drawText("including scored practice in every lesson.", { x: 84, y: 260, size: 13, font: regular, color: MUTE });
  page.drawLine({ start: { x: 84, y: 130 }, end: { x: 708, y: 130 }, thickness: 0.75, color: LINE });
  page.drawText(`Completed ${c.completed}        Certificate ID ${c.id}`, { x: 84, y: 108, size: 10, font: regular, color: MUTE });
  if (c.verifyUrl) page.drawText(`Verify at ${c.verifyUrl}`, { x: 84, y: 92, size: 10, font: regular, color: MUTE });
  return doc.save();
}
