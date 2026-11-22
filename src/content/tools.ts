import type { Section, Tool } from "./schema";
import { draftLetter, explainYourUse, firstDraft, notesToActions, rewriteProcedure, safeInputs, spreadsheetSafely, verifyAnswer, workflowLibrary } from "./lessons";

type ToolInput = Pick<Tool, "slug" | "kind" | "title" | "summary"> & { prompt?: string; checks?: string[]; sections?: Section[] };

const APPROVED = "Use a tool your institution has approved for this kind of information";

const safeCard: Omit<ToolInput, "slug" | "title"> = {
  kind: "Desk card",
  summary: "A one-page guide to what may and may not go into an AI tool.",
  prompt: safeInputs.right.prompt,
  checks: [APPROVED, "Describe the situation, not the customer", "When unsure, treat it as never and ask"],
  sections: [
    { heading: "Safe: public or generic", items: ["Published fee schedules and product descriptions", "General questions about a kind of situation", "Your own wording with no customer or internal details"] },
    { heading: "Restricted: approved tools only", items: ["Internal procedures and policies", "Internal memos and meeting notes with names removed", "Aggregated figures with no account-level data"] },
    { heading: "Never: stays out of every AI tool", items: ["Customer or member names, addresses, tax IDs and account numbers, including partial numbers", "Balances, transactions and credit information tied to a person", "Passwords, access codes and security answers"] },
    { heading: "Before you paste, ask", items: ["Could this identify a person or an account?", "Is this tool approved for this class of information?", "Would I be comfortable showing this request to my manager?"] },
  ],
};

const fourPart: Omit<ToolInput, "slug" | "title"> = {
  kind: "Template",
  summary: "Role, material, structure and checks, in a prompt you can reuse.",
  prompt: firstDraft.right.prompt,
  checks: [APPROVED, "Paste only facts that are approved to share", "Read the draft against your facts before you send it"],
  sections: [
    { heading: "1. Role", items: ["Who the tool is helping and who will read the result", "Example: You are helping a branch manager write to customers."] },
    { heading: "2. Material", items: ["The facts it may use, and only those", "Example: Using only the facts below."] },
    { heading: "3. Structure", items: ["Length, sections and tone", "Example: Under 120 words, plain language, date in the first sentence."] },
    { heading: "4. Checks", items: ["What to mark as missing or uncertain", "Example: Mark anything you could not find in the facts."] },
    { heading: "Blank template", items: ["You are helping [ROLE] write to [READER]. Using only the material below, write [WHAT]. Keep it [LENGTH AND TONE]. Mark anything missing. Material: [PASTE]"] },
  ],
};

const verify: Omit<ToolInput, "slug" | "title"> = {
  kind: "Checklist",
  summary: "Checks to run before you rely on an AI answer.",
  prompt: verifyAnswer.right.prompt,
  checks: ["Check anything that leaves your desk or goes into a file", "Compare against the source, not against how confident the answer sounds", "Note what you checked"],
  sections: [
    { heading: "The five checks", items: ["Numbers: each figure matches the source", "Dates and times: each matches the source", "Names and titles: spelled and attributed correctly", "Policy statements: the source says what the answer claims", "Gaps: anything the tool marked as not found is resolved or removed"] },
    { heading: "If something fails", items: ["Correct it from the source, not from memory", "Ask the tool to list its facts again after your correction", "If you cannot verify it, leave it out"] },
  ],
};

const library: Omit<ToolInput, "slug" | "title"> = {
  kind: "Library",
  summary: "Your tools, organized for daily use.",
  prompt: workflowLibrary.right.prompt,
  checks: ["Keep the safety step with every entry", "Keep the check with every entry", "Remove entries you no longer use"],
  sections: [
    { heading: "One entry per tool", items: ["Name: what you call it", "Use when: the situation that calls for it", "Prompt: in your own wording", "Remove first: what must not go in", "Check: how you confirm the result"] },
    { heading: "Keeping it useful", items: ["Review the library once a month", "Add an entry when a prompt works twice", "Share entries with the safety step and check attached"] },
  ],
};

export const tools: ToolInput[] = [
  { slug: "safe-inputs-card", title: "What is safe to put into an AI tool", ...safeCard },
  { slug: "four-part-prompt", title: "Four-part prompt for bank work", ...fourPart },
  {
    slug: "credit-brief",
    kind: "Template",
    title: "One-page credit brief",
    summary: "Turn a long loan package into a summary where every figure can be traced to its page.",
    prompt:
      "You are assisting a commercial credit analyst. Using only the attached de-identified package, write a one-page brief: purpose, repayment sources, key ratios with page references, and open questions. Mark anything you could not find.",
    checks: ["Use your institution's approved AI tool", "Remove borrower names, tax IDs and account numbers first", "Check every ratio against the cited page before it goes in a file"],
    sections: [
      { heading: "Brief layout", items: ["Borrower: [de-identified reference]", "Purpose: [one sentence]", "Repayment: [primary and secondary source]", "Key ratios: [ratio, value, page] for debt service coverage, leverage and liquidity", "Open questions: [what the package did not answer]", "Verified against source by: [name and date]"] },
      { heading: "Verification checklist", items: ["Each ratio matches the figure on the cited page", "Each page reference points to the right page", "Nothing in the brief is absent from the package", "Open questions are followed up or noted in the file", "The brief is marked as AI-assisted where your policy requires it"] },
    ],
  },
  { slug: "verify-checklist", title: "Verify an AI answer", ...verify },
  {
    slug: "letter-prompts",
    kind: "Prompt set",
    title: "Customer and member letters",
    summary: "Prompts for request, reminder and follow-up letters, with personal details kept out.",
    prompt: draftLetter.right.prompt,
    checks: [APPROVED, "Use placeholders; add real details in your own system", "Decision letters follow wording set by compliance and are not covered here"],
    sections: [
      { heading: "Request for documents", items: [draftLetter.right.prompt] },
      { heading: "Reminder", items: ["Draft a short, courteous reminder that [ITEMS] are still needed by [DATE]. Under 100 words. Use [NAME] as a placeholder and include a contact line."] },
      { heading: "Thank you and next steps", items: ["Draft a note confirming we received [ITEMS] and explaining the next step in one sentence. Under 80 words, plain language, placeholders for names and dates."] },
      { heading: "Appointment follow-up", items: ["Draft a follow-up after a branch appointment summarizing the three points listed below. Under 120 words. Use placeholders for personal details. Points: [LIST]"] },
    ],
  },
  {
    slug: "meeting-actions",
    kind: "Workflow",
    title: "Meeting notes to actions",
    summary: "Turn notes into decisions, owners and dates.",
    prompt: notesToActions.right.prompt,
    checks: [APPROVED, "Remove customer names from the notes first", "Compare the result with your notes before sending"],
    sections: [
      { heading: "Steps", items: ["Remove customer names and account details from your notes", "Send the prompt with the notes", "Check each action has an owner and a date; set any that are missing", "Resolve or assign each open question", "Send the result to attendees"] },
      { heading: "Output format", items: ["Decisions: one line each", "Actions: owner, task, due date", "Open questions: what nobody could answer"] },
    ],
  },
  {
    slug: "procedure-rewriter",
    kind: "Prompt",
    title: "Procedure rewriter",
    summary: "Rewrite a dense procedure as plain steps and see exactly what changed.",
    prompt: rewriteProcedure.right.prompt,
    checks: ["Use a tool approved for internal documents", "Compare every control and dollar limit with the original", "The procedure owner approves the rewrite"],
    sections: [
      { heading: "Review the change list", items: ["Every step in the original appears in the rewrite", "Every dollar limit is unchanged", "Every control, such as dual control or a second person present, is unchanged", "Anything listed as changed or left out is accepted or restored"] },
    ],
  },
  {
    slug: "deidentify-steps",
    kind: "Steps",
    title: "De-identify a spreadsheet",
    summary: "Remove account identifiers before you ask AI about your data.",
    prompt: spreadsheetSafely.right.prompt,
    checks: [APPROVED, "Aggregate in your spreadsheet, not in the AI tool", "Follow your institution's policy on minimum group sizes"],
    sections: [
      { heading: "Steps", items: ["Copy the data to a new sheet; never edit the original", "Delete name, account number, address and tax ID columns", "Group exact values into bands, such as days past due", "Summarize by category so no row is a single account", "Check small groups; combine any that could point to one person", "Share only the summary table"] },
      { heading: "Ask well", items: ["State that the table has no account-level data", "Ask a specific question", "Ask for the calculation behind each figure"] },
    ],
  },
  {
    slug: "use-case-record",
    kind: "Template",
    title: "AI use-case record",
    summary: "Record what you use AI for, with what data, and who checks it.",
    prompt: explainYourUse.right.prompt,
    checks: ["Use your institution's own form if it has one", "Update the record when the task, tool or data changes", "Share it with your manager"],
    sections: [
      { heading: "Record", items: ["Task: [what the AI helps with]", "Tool: [the approved tool]", "Data that goes in: [classes of information]", "Data that never goes in: [classes of information]", "How output is checked: [who checks what]", "Owner: [team or person]", "Last updated: [date]"] },
    ],
  },
  { slug: "workflow-library", title: "Your personal workflow library", ...library },
  { slug: "starter-classification", title: "Data classification desk card", ...safeCard },
  { slug: "starter-prompt", title: "Your first useful prompt", ...fourPart },
  { slug: "starter-verify", title: "Quick verification checklist", ...verify },
  { slug: "starter-library", title: "Starter workflow library", ...library },
];
