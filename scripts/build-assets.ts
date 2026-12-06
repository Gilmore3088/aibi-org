/**
 * Generates downloadable files and video scripts from the content files.
 *   npm run assets
 * Outputs: public/downloads/playbooks/*.{docx,pdf} and docs/video-scripts/*.md
 * Tool files are not written here: they are built on request for learners who have earned them.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { courses, getTool, playbooks } from "../src/lib/content";
import { documentDocx } from "../src/lib/files/docx";
import { documentPdf, type FileDoc } from "../src/lib/files/pdf";

const root = path.resolve(__dirname, "..");
const out = (...p: string[]) => {
  const full = path.join(root, ...p);
  mkdirSync(path.dirname(full), { recursive: true });
  return full;
};

async function files(dir: string, slug: string, d: FileDoc) {
  writeFileSync(out("public", "downloads", dir, `${slug}.docx`), await documentDocx(d));
  writeFileSync(out("public", "downloads", dir, `${slug}.pdf`), await documentPdf(d));
}

function script(courseTitle: string, n: number, lesson: (typeof courses)[number]["lessons"][number]): string {
  const b = lesson.body;
  const tool = getTool(lesson.tool)!;
  const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
  return `# Lesson ${n}: ${lesson.title}

Course: ${courseTitle}
Target length: ${b.video.duration} of video, ${lesson.minutes} minutes including practice
Takeaway: ${tool.title} (${tool.kind.toLowerCase()})

Read the SAY lines aloud. SHOW lines describe what is on screen. Record your screen in the approved AI tool with fictional data only.

## 1. The task (about 1 minute)

SHOW: Title card with the lesson title.

SAY: In this lesson you will learn to ${lesson.title.charAt(0).toLowerCase()}${lesson.title.slice(1)}. ${b.summary}

SAY: This takes about ${lesson.minutes} minutes. You will watch it done two ways, then try it yourself with the practice coach.

## 2. The wrong way (about 2 minutes)

SHOW: Type this into the tool, then stop before sending.

> ${b.wrong.strike} ${b.wrong.rest}

SAY: This is what most people try first. Here is what goes wrong.

${list(b.wrong.points)}

SAY: Do not send this. Close it and start again.

## 3. The right way (about 3 minutes)

SHOW: Type this request and send it. Use the fictional sample: ${b.practice.sample.title}.

> ${b.right.prompt}

SAY: Notice three things about this request.

${list(b.right.points)}

SHOW: Scroll through the result. Point to where the output shows each of the three things.

## 4. Hand off to practice (about 30 seconds)

SAY: Now you try. ${b.practice.instruction} The coach checks three things:

${list(b.practice.rubric.map((c) => c.title))}

SAY: You can try as many times as you like.

## 5. The takeaway (shown after practice)

SAY: You now have ${tool.title.charAt(0).toLowerCase()}${tool.title.slice(1)} saved in your toolkit. Before you use it at your desk:

${list(tool.checks)}

## Recording checklist

- [ ] Only fictional data appears on screen
- [ ] No real customer, member, employee or institution names
- [ ] The tool on screen is one you are permitted to show
- [ ] Captions reviewed after upload
`;
}

async function main() {
  for (const p of playbooks) await files("playbooks", p.slug, { kind: p.kind, title: p.title, summary: p.intro, sections: p.sections });
  let scripts = 0;
  for (const c of courses) {
    for (const [i, l] of c.lessons.entries()) {
      writeFileSync(out("docs", "video-scripts", c.slug, `${String(i + 1).padStart(2, "0")}-${l.slug}.md`), script(c.title, i + 1, l));
      scripts++;
    }
  }
  console.log(`Wrote ${playbooks.length} playbooks (docx and pdf each) and ${scripts} video scripts. Tool files are built on request by /api/tools/[tool]/download.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
