import type { Tool } from "./schema";

type ToolInput = Omit<Tool, "prompt" | "checks"> & Partial<Pick<Tool, "prompt" | "checks">>;

export const tools: ToolInput[] = [
  { slug: "safe-inputs-card", kind: "Desk card", title: "What is safe to put into an AI tool", summary: "A one-page guide to what may and may not go into an AI tool." },
  { slug: "four-part-prompt", kind: "Template", title: "Four-part prompt for bank work", summary: "Role, material, structure and checks, in a prompt you can reuse." },
  {
    slug: "credit-brief",
    kind: "Template",
    title: "One-page credit brief",
    summary: "Turn a long loan package into a summary where every figure can be traced to its page.",
    prompt:
      "You are assisting a commercial credit analyst. Using only the attached de-identified package, write a one-page brief: purpose, repayment sources, key ratios with page references, and open questions. Mark anything you could not find.",
    checks: [
      "Use your institution's approved AI tool",
      "Remove borrower names, tax IDs and account numbers first",
      "Check every ratio against the cited page before it goes in a file",
    ],
  },
  { slug: "verify-checklist", kind: "Checklist", title: "Verify an AI answer", summary: "Five checks to run before you rely on an AI answer." },
  { slug: "letter-prompts", kind: "Prompt set", title: "Customer and member letters", summary: "Prompts for request, decision and follow-up letters." },
  { slug: "meeting-actions", kind: "Workflow", title: "Meeting notes to actions", summary: "Turn notes into decisions, owners and dates." },
  { slug: "procedure-rewriter", kind: "Prompt", title: "Procedure rewriter", summary: "Rewrite a dense procedure as plain steps." },
  { slug: "deidentify-steps", kind: "Steps", title: "De-identify a spreadsheet", summary: "Remove account identifiers before analysis." },
  { slug: "use-case-record", kind: "Template", title: "AI use-case record", summary: "Record what you use AI for, with what data, and who checks it." },
  { slug: "workflow-library", kind: "Library", title: "Your personal workflow library", summary: "Your tools, organized for daily use." },
  { slug: "starter-classification", kind: "Desk card", title: "Data classification desk card", summary: "Sort information into safe, restricted and never." },
  { slug: "starter-prompt", kind: "Template", title: "Your first useful prompt", summary: "A prompt structure that gets a usable first draft." },
  { slug: "starter-verify", kind: "Checklist", title: "Quick verification checklist", summary: "Three checks for any AI answer." },
  { slug: "starter-library", kind: "Library", title: "Starter workflow library", summary: "A place to keep the tools you make." },
];
