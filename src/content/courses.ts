import type { Course, Lesson, LessonBody } from "./schema";
import { draftLetter, explainYourUse, firstDraft, notesToActions, rewriteProcedure, safeInputs, spreadsheetSafely, verifyAnswer, workflowLibrary } from "./lessons";

type LessonInput = Omit<Lesson, "free"> & { free?: boolean };
type CourseInput = Omit<Course, "lessons" | "skills" | "audience"> & { lessons: LessonInput[]; skills?: string[]; audience?: string };

const creditBrief: LessonBody = {
  summary: "You will leave with a credit brief template and a verification checklist.",
  video: {
    muxPlaybackId: null,
    policy: "signed",
    transcript: [],
    duration: "6:30",
    chapters: [
      { label: "Task", time: "0:00" },
      { label: "Wrong way", time: "1:10" },
      { label: "Right way", time: "3:05" },
      { label: "Practice", time: "6:30" },
      { label: "Takeaway", time: "10:20" },
    ],
  },
  wrong: {
    strike: "Summarize this.",
    rest: "[Whole loan package pasted, with names, tax IDs and account numbers]",
    points: [
      "Customer information leaves the bank.",
      "No structure, so nothing can be checked.",
      "Figures are accepted without verification.",
    ],
  },
  right: {
    prompt:
      "Using only the attached de-identified package, write a one-page brief: purpose, repayment sources, key ratios with page references, and open questions. Mark anything you could not find.",
    highlights: ["de-identified package", "with page references"],
    points: [
      "Approved tool, identifiers removed first.",
      "Page references make every figure traceable.",
      "A person checks each ratio against the source.",
    ],
  },
  practice: {
    instruction: "Write the request you would give an approved AI tool for this package.",
    example:
      "Summarize the attached de-identified package for a credit analyst. Include purpose, repayment sources, and key ratios.",
    model:
      "Summarize the attached de-identified package for a credit analyst. Include purpose, repayment sources and key ratios, with the page number beside every figure. Mark anything you could not find.",
    rubric: [
      {
        id: "deidentified",
        title: "Uses de-identified data",
        hint: "Say that the package has had identifiers removed.",
        signals: [["de-identified", "deidentified", "redacted", "anonymized", "identifiers removed"]],
      },
      {
        id: "structure",
        title: "Sets the reader and structure",
        hint: "Name who the brief is for and the sections you want.",
        signals: [
          ["analyst", "officer", "committee", "underwriter"],
          ["purpose", "repayment", "ratio", "sections", "open questions"],
        ],
      },
      {
        id: "traceable",
        title: "Makes figures traceable",
        hint: "Ask for a page reference beside every figure.",
        signals: [["page number", "page reference", "page ref", "cite the page", "page beside", "source page"]],
      },
    ],
    sample: {
      title: "Sample Bakery Co. loan package",
      meta: "38 pages · fictional borrower",
      pages: [
        {
          n: 13,
          section: "Section 4: Financial summary",
          heading: "Income statement highlights",
          head: ["", "FY2023", "FY2024", "FY2025"],
          rows: [
            ["Revenue", "$1.42M", "$1.51M", "$1.63M"],
            ["Gross margin", "58%", "59%", "59%"],
            ["Operating expenses", "$612K", "$644K", "$689K"],
          ],
          note: "Figures are fictional and for practice only.",
        },
        {
          n: 14,
          section: "Section 4: Financial summary",
          heading: "Cash flow and debt service",
          head: ["", "FY2023", "FY2024", "FY2025"],
          rows: [
            ["Revenue", "$1.42M", "$1.51M", "$1.63M"],
            ["Cash available for debt service", "$212K", "$231K", "$254K"],
            ["Annual debt service", "$158K", "$158K", "$171K"],
            ["Debt service coverage", "1.34x", "1.46x", "1.49x"],
          ],
          note: "Borrower identifiers were removed before this package was shared with the AI tool.",
        },
        {
          n: 15,
          section: "Section 5: Collateral",
          heading: "Equipment schedule",
          head: ["", "Year", "Cost", "Condition"],
          rows: [
            ["Deck oven", "2021", "$48K", "Good"],
            ["Spiral mixer", "2023", "$19K", "Good"],
            ["Proposed: tunnel oven", "New", "$165K", "New"],
          ],
          note: "Figures are fictional and for practice only.",
        },
      ],
    },
  },
  questions: [
    {
      q: "Why remove identifiers first?",
      a: "This lesson teaches removing borrower names, tax IDs and account numbers before any package goes into an AI tool, so customer information does not leave the bank. Your institution's own policy decides what else must be removed.",
    },
    {
      q: "What counts as an approved tool?",
      a: "The tool your institution has reviewed and permitted for this kind of work. This lesson does not name one. Ask your manager or compliance team which tools are approved.",
    },
    {
      q: "Does this work for consumer loans?",
      a: "The method is the same: remove identifiers, ask for a fixed structure, and require page references. This lesson's template is built for a commercial package, so you would change the ratios and sections.",
    },
  ],
  sources: ["tprm-2023"],
};

const foundations: CourseInput = {
  slug: "ai-foundations-for-bankers",
  title: "AI Foundations for Bankers",
  kind: "Foundation course",
  summary:
    "Use AI safely on ten everyday bank tasks. Each lesson takes about 12 minutes and ends with a tool you keep.",
  blurb: "Use AI safely on everyday bank work. Ten tools to keep.",
  level: "Beginner",
  cover: "Foundations",
  price: "[PRICE]",
  status: "available",
  roles: ["all"],
  audience: "Anyone at a community bank or credit union who writes, summarizes or reviews documents. No technical background is needed.",
  skills: ["Classifying data before using AI", "Prompt writing", "Summarizing long documents", "Verifying AI output", "Customer and member letters", "Meeting notes to actions", "Procedure writing", "Spreadsheet analysis", "Documenting AI use", "Building a workflow library"],
  lessons: [
    { slug: "safe-inputs", title: "Decide what is safe to put into an AI tool", minutes: 9, module: "Start safely", cover: "Safe inputs", tool: "safe-inputs-card", free: true, body: safeInputs },
    { slug: "first-draft-prompt", title: "Write a prompt that gets a usable first draft", minutes: 11, module: "Start safely", cover: "First prompt", tool: "four-part-prompt", body: firstDraft },
    { slug: "summarize-and-verify", title: "Summarize a long loan package into a one-page brief you can verify", minutes: 12, module: "Everyday tasks", cover: "Credit brief", tool: "credit-brief", body: creditBrief },
    { slug: "check-an-answer", title: "Check an AI answer before you rely on it", minutes: 10, module: "Everyday tasks", cover: "Verify it", tool: "verify-checklist", body: verifyAnswer },
    { slug: "draft-a-letter", title: "Draft a customer or member letter", minutes: 12, module: "Everyday tasks", cover: "Letters", tool: "letter-prompts", body: draftLetter },
    { slug: "notes-to-actions", title: "Turn meeting notes into actions", minutes: 9, module: "Everyday tasks", cover: "Actions", tool: "meeting-actions", body: notesToActions },
    { slug: "rewrite-a-procedure", title: "Rewrite a procedure in plain steps", minutes: 11, module: "Everyday tasks", cover: "Procedures", tool: "procedure-rewriter", body: rewriteProcedure },
    { slug: "spreadsheet-safely", title: "Analyze a spreadsheet without exposing accounts", minutes: 13, module: "Make it stick", cover: "Spreadsheets", tool: "deidentify-steps", body: spreadsheetSafely },
    { slug: "explain-your-use", title: "Explain your AI use to a manager or examiner", minutes: 10, module: "Make it stick", cover: "Explain it", tool: "use-case-record", body: explainYourUse },
    { slug: "workflow-library", title: "Build your personal workflow library", minutes: 12, module: "Make it stick", cover: "Your library", tool: "workflow-library", body: workflowLibrary },
  ],
};

const firstHour: CourseInput = {
  slug: "your-first-hour-with-ai",
  title: "Your First Hour with AI at the Bank",
  kind: "Free course",
  summary: "Four short lessons on safe first use. No payment, four tools to keep.",
  blurb: "Safe habits and your first four tools.",
  level: "Beginner",
  cover: "First hour",
  price: "Free",
  status: "available",
  roles: ["all"],
  audience: "Bank and credit union staff who have not used AI at work yet, or have only tried it.",
  skills: ["Classifying data before using AI", "Prompt writing", "Verifying AI output", "Building a workflow library"],
  lessons: [
    { slug: "what-is-safe", title: "Decide what is safe to put into an AI tool", minutes: 9, module: "Your first hour", cover: "Safe inputs", tool: "starter-classification", free: true, body: safeInputs },
    { slug: "first-prompt", title: "Write a prompt that gets a usable first draft", minutes: 11, module: "Your first hour", cover: "First prompt", tool: "starter-prompt", free: true, body: firstDraft },
    { slug: "verify-it", title: "Check an AI answer before you rely on it", minutes: 10, module: "Your first hour", cover: "Verify it", tool: "starter-verify", free: true, body: verifyAnswer },
    { slug: "your-toolkit", title: "Set up your personal toolkit", minutes: 9, module: "Your first hour", cover: "Your toolkit", tool: "starter-library", free: true, body: workflowLibrary },
  ],
};

const soon = (slug: string, title: string, role: string, blurb: string, cover: string): CourseInput => ({
  slug,
  title,
  kind: `Role course · ${role}`,
  summary: blurb,
  blurb,
  level: "Intermediate",
  cover,
  price: "[PRICE]",
  status: "soon",
  roles: [role],
  lessons: [],
});

export const courses: CourseInput[] = [
  foundations,
  firstHour,
  soon("ai-for-lenders", "AI for Lenders", "Lending", "Credit briefs, borrower letters and file reviews.", "Lending"),
  soon("ai-for-compliance", "AI for Compliance and BSA", "Compliance and BSA", "Use-case inventories, vendor questions and policy checks.", "Compliance"),
  soon("ai-for-operations", "AI for Bank Operations", "Operations", "Procedures, exception reports and routine replies.", "Operations"),
];
