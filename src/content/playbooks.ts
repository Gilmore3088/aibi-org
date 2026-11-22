import type { Playbook } from "./schema";

export const playbooks: Playbook[] = [
  {
    slug: "acceptable-use-policy",
    kind: "Template",
    title: "AI acceptable-use policy template",
    summary: "A starting policy your institution can adapt.",
    intro:
      "A starting point for a staff policy on generative AI tools. Replace each bracketed item, then have it reviewed by compliance, information security and legal counsel before adoption. This template is educational material and is not legal advice.",
    sections: [
      { heading: "1. Purpose", items: ["This policy sets out how staff of [INSTITUTION] may use generative AI tools in their work, so that the institution gains the benefits while protecting customer or member information and meeting its obligations."] },
      { heading: "2. Scope", items: ["Applies to all employees, contractors and temporary staff.", "Covers any tool that generates text, images, code or analysis from a prompt, whether supplied by the institution or available publicly."] },
      { heading: "3. Approved tools", items: ["Staff may use only the tools listed in [APPROVED TOOLS LIST] for institution work.", "[OWNER] maintains the list and reviews each tool before approval, including its data handling.", "Personal accounts on public AI tools must not be used for institution work."] },
      { heading: "4. Information that must never be entered", items: ["Customer or member names, addresses, tax identification numbers and account numbers, in whole or in part.", "Balances, transactions or credit information tied to an identifiable person.", "Passwords, access codes or security answers.", "[ANY OTHER CLASS THE INSTITUTION RESTRICTS]"] },
      { heading: "5. Information allowed in approved tools", items: ["Public information.", "Internal documents classified [CLASSIFICATION], in tools approved for that classification.", "De-identified or aggregated data that cannot be traced to a person or account."] },
      { heading: "6. Human review", items: ["Staff are responsible for anything they produce with AI assistance.", "Figures, dates, names and statements of policy must be checked against a source before use.", "AI output must not be the sole basis for a decision about a customer or member."] },
      { heading: "7. Uses that need prior approval", items: ["Any use that affects credit, account or employment decisions.", "Any customer-facing or member-facing use.", "Any new tool, integration or automated process.", "Approval is given by [APPROVER]."] },
      { heading: "8. Records", items: ["Each team keeps a record of its AI uses: the task, the tool, the data involved and how output is checked.", "[OWNER] keeps the institution's inventory of AI uses."] },
      { heading: "9. Training", items: ["Staff complete [TRAINING] before using approved tools and [FREQUENCY] thereafter."] },
      { heading: "10. Reporting concerns", items: ["Report any suspected entry of restricted information into an AI tool to [CONTACT] immediately.", "Report inaccurate or inappropriate AI output that reached a customer or member to [CONTACT]."] },
      { heading: "11. Review", items: ["This policy is owned by [OWNER] and reviewed at least [FREQUENCY], and whenever relevant guidance changes."] },
    ],
  },
  {
    slug: "never-paste",
    kind: "Desk reference",
    title: "What never to paste into an AI tool",
    summary: "A one-page desk reference for every employee.",
    intro: "Keep this at your desk. When in doubt, leave it out and ask. Your institution's own policy overrides this reference.",
    sections: [
      { heading: "Never", items: ["Customer or member names, addresses, phone numbers and email addresses", "Tax identification numbers and dates of birth", "Account, card and loan numbers, including the last four digits", "Balances, transactions, credit reports and scores tied to a person", "Passwords, access codes, security questions and answers", "Anything from a suspicious activity review"] },
      { heading: "Only in tools approved for internal information", items: ["Internal procedures, policies and memos", "Meeting notes, with customer names removed", "Aggregated reports with no account-level rows", "Vendor contracts and pricing"] },
      { heading: "Generally fine", items: ["Published rates, fees and product descriptions", "General questions about a kind of situation", "Your own draft wording with no customer or internal details"] },
      { heading: "Three questions before you paste", items: ["Could this identify a person or an account?", "Is this tool approved for this information?", "Would I show this request to my manager?"] },
      { heading: "If you make a mistake", items: ["Stop. Do not try to delete and carry on.", "Tell [CONTACT] straight away, with what was entered and into which tool."] },
    ],
  },
  {
    slug: "lender-prompts",
    kind: "Prompt set",
    title: "Prompt pack for lenders",
    summary: "Tested prompts for memos, summaries and letters.",
    intro:
      "Six prompts for everyday lending work. Use them only in a tool your institution has approved, only with de-identified material, and check every figure against its source before it goes into a file.",
    sections: [
      { heading: "1. One-page credit brief", items: ["You are assisting a commercial credit analyst. Using only the attached de-identified package, write a one-page brief: purpose, repayment sources, key ratios with page references, and open questions. Mark anything you could not find."] },
      { heading: "2. Financial statement spread check", items: ["Using only the attached de-identified statements, list year-over-year changes above 10 percent in revenue, margins and debt, with the page and line for each figure. Show each calculation."] },
      { heading: "3. Questions for the borrower", items: ["From the attached de-identified package, list the ten questions a credit officer would most want answered before approval, most important first, each with the page that raised it."] },
      { heading: "4. Covenant summary", items: ["Summarize the financial covenants in the attached de-identified term sheet as a table: covenant, threshold, test date, page. Do not interpret; quote the threshold as written."] },
      { heading: "5. Missing documents letter", items: ["Draft a letter from a loan processor to an applicant asking for the items listed below. Plain and courteous, under 150 words, with a due date and a contact line. Use [NAME] and [DATE] as placeholders. Items: [LIST]"] },
      { heading: "6. Annual review outline", items: ["Using only the attached de-identified prior-year review and current financials, outline this year's annual review: what changed, what stayed the same, and open items, with page references."] },
      { heading: "Before you use any of these", items: ["Remove borrower names, tax IDs and account numbers", "Use your institution's approved tool", "Check every figure against the cited page"] },
    ],
  },
];
