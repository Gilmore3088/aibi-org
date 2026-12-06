import type { LessonBody } from "./schema";

type Table = { n: number; section: string; heading: string; head: string[]; rows: string[][]; note?: string };
type Input = {
  summary: string;
  duration: string;
  wrong: LessonBody["wrong"];
  right: LessonBody["right"];
  instruction: string;
  example: string;
  model: string;
  rubric: LessonBody["practice"]["rubric"];
  sample: { title: string; meta: string; pages: Table[] };
  questions: LessonBody["questions"];
  sources?: string[];
  /** Set true when the lesson is offered as a free preview anywhere, so its video must play without sign-in. */
  open?: boolean;
};

const FICTIONAL = "Figures and names are fictional and for practice only.";

function lesson(i: Input): LessonBody {
  return {
    summary: i.summary,
    video: {
      muxPlaybackId: null,
      policy: i.open ? "public" : "signed",
      transcript: [],
      duration: i.duration,
      chapters: [
        { label: "Task", time: "0:00" },
        { label: "Wrong way", time: "1:00" },
        { label: "Right way", time: "2:45" },
        { label: "Practice", time: i.duration },
        { label: "Takeaway", time: "after practice" },
      ],
    },
    wrong: i.wrong,
    right: i.right,
    practice: {
      instruction: i.instruction,
      example: i.example,
      model: i.model,
      rubric: i.rubric,
      sample: { ...i.sample, pages: i.sample.pages.map((p) => ({ ...p, note: p.note ?? FICTIONAL })) },
    },
    questions: i.questions,
    sources: i.sources ?? [],
  };
}

export const safeInputs = lesson({
  open: true,
  summary: "You will leave with a desk card that sorts information into safe, restricted and never.",
  duration: "5:10",
  wrong: {
    strike: "Here is the customer's file. How should I answer this complaint?",
    rest: "[Complaint pasted with full name, account number, address and balance]",
    points: [
      "Personal customer information leaves the bank.",
      "The tool may not be approved for customer data.",
      "Nothing records what was shared.",
    ],
  },
  right: {
    prompt:
      "A customer is disputing a returned-item fee on a checking account. Without any names or account details, list three questions I should answer before I reply.",
    highlights: ["Without any names or account details"],
    points: [
      "The situation is described, not the customer.",
      "It works in any tool your institution has approved.",
      "There is nothing to take back later.",
    ],
  },
  instruction: "Rewrite the request so it contains no customer information and still gets you useful help.",
  example: "A customer says a fee was charged in error. Draft a reply.",
  model: "A customer is disputing a fee on a checking account. With no names or account details, list the questions I should answer before I reply.",
  rubric: [
    { id: "no-identifiers", title: "States that identifiers are left out", hint: "Say plainly that the request has no names or account details.", signals: [["without any names", "no names", "no customer information", "no account details", "no personal information", "no identifying", "de-identified"]] },
    { id: "situation", title: "Describes the situation in general terms", hint: "Describe the kind of problem, such as a fee dispute.", signals: [["fee", "dispute", "complaint", "charge", "overdraft", "returned"]] },
    { id: "output", title: "Asks for a specific output", hint: "Ask for a draft, a list of questions or steps.", signals: [["draft", "list", "questions", "steps", "outline"]] },
  ],
  sample: {
    title: "Complaint file: R. Alvarez",
    meta: "2 pages · fictional customer",
    pages: [
      { n: 1, section: "Customer file", heading: "What is in the file", head: ["Item", "Example", "Class"], rows: [["Full name", "Rosa Alvarez", "Never"], ["Account number", "Ending 4417", "Never"], ["Three months of balances", "Statement lines", "Never"], ["The fee schedule", "Public document", "Safe"], ["The question to answer", "Was the fee correct?", "Safe"]] },
      { n: 2, section: "Desk card", heading: "Three classes of information", head: ["Class", "Meaning", "Examples"], rows: [["Safe", "Public or generic", "Published fees, general questions"], ["Restricted", "Internal, approved tools only", "Procedures, internal memos"], ["Never", "Stays out of every AI tool", "Customer details, passwords"]], note: "Your institution's own data classification policy overrides this card." },
    ],
  },
  questions: [
    { q: "Are the last four digits of an account safe?", a: "This lesson treats any account identifier as never, including partial numbers. Your institution's policy may say more; follow it." },
    { q: "Can I paste an internal procedure?", a: "Internal documents are restricted in this lesson: only in a tool your institution has approved for internal information. If you are not sure a tool is approved, ask before you paste." },
    { q: "Who decides which tools are approved?", a: "Your institution does. This lesson does not name a tool. Ask your manager, IT or compliance team for the approved list." },
  ],
  sources: ["tprm-2023", "ncua-ai-resource"],
});

export const firstDraft = lesson({
  open: true,
  summary: "You will leave with a four-part prompt template you can reuse for most writing tasks.",
  duration: "6:05",
  wrong: {
    strike: "Write an email about the new hours.",
    rest: "",
    points: ["No reader is named, so the tone is a guess.", "No facts are given, so the tool invents them.", "No format is set, so you rewrite it anyway."],
  },
  right: {
    prompt:
      "You are helping a branch manager. Using only the facts below, write a short notice for customers about new Saturday hours. Keep it under 120 words in plain language, with the effective date in the first sentence. Facts: [paste the approved facts]",
    highlights: ["Using only the facts below", "under 120 words"],
    points: ["Role and reader set the tone.", "Supplied facts stop the tool inventing details.", "Length and format make the draft usable as written."],
  },
  instruction: "Write a four-part prompt for the branch notice, using the fact sheet.",
  example: "Write a notice for customers about new Saturday hours at the Maple Street branch.",
  model: "You are helping a branch manager write to customers. Using only the facts below, write a notice about new Saturday hours in under 120 words, with the effective date first.",
  rubric: [
    { id: "role", title: "Sets the role and the reader", hint: "Say who the tool is helping and who will read the result.", signals: [["you are", "act as", "helping a", "as a branch"], ["customers", "members", "staff"]] },
    { id: "facts", title: "Limits it to supplied facts", hint: "Tell it to use only the facts you provide.", signals: [["only the facts", "using only", "facts below", "from the fact sheet", "do not add"]] },
    { id: "format", title: "Sets length or format", hint: "Give a word limit or a structure.", signals: [["words", "sentences", "bullet", "paragraphs", "one paragraph"]] },
  ],
  sample: {
    title: "Branch hours fact sheet",
    meta: "2 pages · fictional branch",
    pages: [
      { n: 1, section: "Approved facts", heading: "Saturday hours change", head: ["Fact", "Detail"], rows: [["Branch", "Maple Street"], ["Change", "Saturday lobby hours become 9 a.m. to 1 p.m."], ["Effective", "First Saturday of next month"], ["Drive-through", "Unchanged"], ["Questions", "Branch front desk"]] },
      { n: 2, section: "Template", heading: "The four parts of a prompt", head: ["Part", "What it does"], rows: [["Role", "Who the tool is helping and who will read it"], ["Material", "The facts it may use, and only those"], ["Structure", "Length, sections and tone"], ["Checks", "What to mark as missing or uncertain"]], note: "This template is your takeaway from the lesson." },
    ],
  },
  questions: [
    { q: "How long should a prompt be?", a: "Long enough to cover the four parts in this lesson: role, material, structure and checks. Most are three to five sentences plus the material." },
    { q: "What if I do not have all the facts?", a: "Ask the tool to mark what is missing instead of filling the gap. That is the fourth part of the template, checks." },
    { q: "Can I reuse the same prompt?", a: "Yes. Save it in your toolkit and change only the material each time. Lesson 10 turns your saved prompts into a library." },
  ],
});

export const verifyAnswer = lesson({
  open: true,
  summary: "You will leave with a checklist for verifying any AI answer before you use it.",
  duration: "5:40",
  wrong: {
    strike: "Looks right. Sending it.",
    rest: "[AI summary pasted into an email without checking it against the source]",
    points: ["A wrong figure goes out under your name.", "Invented details are easy to miss in fluent text.", "There is no record of what was checked."],
  },
  right: {
    prompt:
      "List every number, date and name in your answer, with the place in my source where each appears. Mark anything that is not in the source.",
    highlights: ["the place in my source", "not in the source"],
    points: ["Every fact is tied to a place you can look.", "Gaps are marked instead of hidden.", "You check a short list, not the whole text."],
  },
  instruction: "The AI summary contains errors. Write the request that would expose them.",
  example: "Is this summary correct?",
  model: "List every number, time and amount in your summary with the section of the source procedure where each appears, and mark anything not found in the source.",
  rubric: [
    { id: "each-fact", title: "Asks for each fact to be listed", hint: "Ask for every number, date and name.", signals: [["every", "each", "all"], ["number", "figure", "date", "fact", "claim", "amount"]] },
    { id: "source", title: "Ties each fact to the source", hint: "Ask where in the source each one appears.", signals: [["where", "section", "page", "quote", "line"], ["source", "procedure", "document"]] },
    { id: "gaps", title: "Asks for gaps to be marked", hint: "Ask it to mark anything not found in the source.", signals: [["not in the source", "not found", "could not find", "missing", "unsupported", "cannot be found"]] },
  ],
  sample: {
    title: "Wire procedure and AI summary",
    meta: "2 pages · fictional procedure",
    pages: [
      { n: 1, section: "AI summary", heading: "What the AI wrote", head: ["Claim", "Value"], rows: [["Same-day wire cutoff", "4:00 p.m."], ["Daily limit without approval", "$25,000"], ["Outgoing wire fee", "$20"], ["Callback required", "Not mentioned"]] },
      { n: 2, section: "Source", heading: "Wire procedure, section 3", head: ["Item", "Value"], rows: [["Same-day wire cutoff", "3:00 p.m."], ["Daily limit without approval", "$25,000"], ["Outgoing wire fee", "$25"], ["Callback required", "Over $10,000"]] },
    ],
  },
  questions: [
    { q: "Do I need to check every answer?", a: "This lesson's rule is to check anything that leaves your desk or goes into a file: figures, dates, names and anything stated as policy." },
    { q: "What if the tool says it is confident?", a: "Confidence is not evidence. The check in this lesson is against your source, not against how sure the answer sounds." },
    { q: "How long does the check take?", a: "In the lesson example it is four items against one page. The request you write makes the tool do the listing, so you only compare." },
  ],
});

export const draftLetter = lesson({
  summary: "You will leave with a prompt set for routine letters that keeps personal details out of the tool.",
  duration: "6:20",
  wrong: {
    strike: "Write a letter asking for the missing documents.",
    rest: "[Applicant's file pasted, with name, address and income]",
    points: ["Personal information leaves the bank.", "The tool guesses which documents are missing.", "The letter may not match your house style."],
  },
  right: {
    prompt:
      "Draft a letter from a loan processor to an applicant asking for the three items listed below. Plain and courteous, under 150 words, with a due date and a contact line. Use [NAME] and [DATE] as placeholders. Items: [list the items]",
    highlights: ["Use [NAME] and [DATE] as placeholders", "the three items listed below"],
    points: ["Placeholders keep the applicant out of the tool.", "A list of items stops the tool inventing requirements.", "You add the details and send from your own system."],
  },
  instruction: "Write the request for a missing-documents letter, using the checklist and house style.",
  example: "Write a letter to John asking for his pay stubs, disclosure page and proof of insurance.",
  model: "Draft a plain, courteous letter under 150 words asking for two recent pay stubs, the signed disclosure page and proof of insurance. Use [NAME] and [DATE] as placeholders and include a contact line.",
  rubric: [
    { id: "placeholders", title: "Uses placeholders for personal details", hint: "Use [NAME] and [DATE] in place of real details.", signals: [["[name]", "placeholder", "[date]", "[applicant]", "[customer]"]] },
    { id: "items", title: "Lists the items needed", hint: "Name all three missing items.", signals: [["pay stub"], ["disclosure"], ["insurance"]] },
    { id: "style", title: "Sets tone and length", hint: "Give a tone and a word limit.", signals: [["plain", "courteous", "friendly", "polite"], ["words", "short", "brief"]] },
  ],
  sample: {
    title: "Missing items checklist",
    meta: "2 pages · fictional applicant",
    pages: [
      { n: 1, section: "Application file", heading: "Document status", head: ["Item", "Status"], rows: [["Two most recent pay stubs", "Missing"], ["Signed disclosure page", "Missing"], ["Proof of insurance", "Missing"], ["Photo identification", "Received"]] },
      { n: 2, section: "House style", heading: "Routine letters", head: ["Rule", "Detail"], rows: [["Tone", "Plain and courteous"], ["Length", "Under 150 words"], ["Always include", "A due date and a contact line"], ["Never include", "Account or identification numbers"]], note: "Decision letters follow separate wording set by compliance and are outside this lesson." },
    ],
  },
  questions: [
    { q: "Can I use this for decision letters?", a: "Not from this lesson. Decision letters use wording controlled by your compliance team. This lesson covers routine requests and follow-ups." },
    { q: "Where do the real details get added?", a: "After the draft comes back, in your own system. The placeholders stay in the AI tool; the applicant's details never go in." },
    { q: "What if the draft sounds stiff?", a: "Add a tone instruction and an example sentence in your house style, then ask for a second version." },
  ],
});

export const notesToActions = lesson({
  summary: "You will leave with a workflow that turns meeting notes into decisions, owners and dates.",
  duration: "5:00",
  wrong: {
    strike: "Summarize this meeting.",
    rest: "[Raw notes pasted, including a customer named in a complaint]",
    points: ["A summary hides who owes what.", "Customer names travel with the notes.", "Decisions and open questions blur together."],
  },
  right: {
    prompt:
      "From the notes below, list the decisions, then the action items as owner, task and due date. Put anything unclear under open questions. Do not add anything that is not in the notes.",
    highlights: ["owner, task and due date", "open questions"],
    points: ["Every action has an owner and a date.", "Unclear points are surfaced, not smoothed over.", "Nothing is added that was not said."],
  },
  instruction: "Write the request that turns these huddle notes into decisions and actions.",
  example: "Summarize these meeting notes.",
  model: "From the notes below, list each decision, then each action with its owner and due date, and put anything unclear under open questions. Add nothing that is not in the notes.",
  rubric: [
    { id: "actions", title: "Asks for owner, task and due date", hint: "Ask for each action with who owns it and when it is due.", signals: [["owner", "who"], ["due", "date", "deadline", "by when"]] },
    { id: "decisions", title: "Separates decisions from actions", hint: "Ask for decisions as their own list.", signals: [["decision"]] },
    { id: "unclear", title: "Flags what is unclear", hint: "Ask for open questions to be listed separately.", signals: [["open question", "unclear", "unresolved", "not decided"]] },
  ],
  sample: {
    title: "Operations huddle notes",
    meta: "2 pages · fictional team",
    pages: [
      { n: 1, section: "Raw notes", heading: "Tuesday operations huddle", head: ["Speaker", "Note"], rows: [["Dana", "Maple Street cash machine ran out twice last week"], ["Lee", "Will ask the vendor about a second weekly fill"], ["Dana", "Decided: teller training moves to the 14th"], ["Priya", "Not sure whether the new hold policy starts this month"], ["Lee", "Needs branch volumes by Friday"]] },
      { n: 2, section: "Target", heading: "What good output contains", head: ["Section", "Contains"], rows: [["Decisions", "What was settled, in one line each"], ["Actions", "Owner, task and due date"], ["Open questions", "What nobody could answer"]], note: "Remove customer names from notes before using an AI tool." },
    ],
  },
  questions: [
    { q: "What if no due date was said?", a: "Ask the tool to write 'no date given' and not to invent one. Then set the date yourself." },
    { q: "Can I paste a recording transcript?", a: "Only into a tool approved for it, and only after removing customer names, as the first lesson teaches." },
    { q: "Who should check the result?", a: "You, against your notes, before it is sent. The lesson's request asks for nothing to be added, which makes that check quick." },
  ],
});

export const rewriteProcedure = lesson({
  summary: "You will leave with a prompt that rewrites a procedure in plain steps and reports what it changed.",
  duration: "6:10",
  wrong: {
    strike: "Make this procedure easier to read.",
    rest: "[Whole procedure pasted]",
    points: ["Steps can be dropped or reordered.", "A control can be softened in the rewrite.", "There is no way to compare against the original."],
  },
  right: {
    prompt:
      "Rewrite the procedure below as numbered steps a new teller can follow. Keep every control and dollar limit exactly as written. After the steps, list anything you changed or left out.",
    highlights: ["Keep every control and dollar limit exactly as written", "list anything you changed or left out"],
    points: ["The reader is named, so the wording fits.", "Controls and limits are protected.", "A change list makes review fast."],
  },
  instruction: "Write the request that rewrites this procedure without weakening it.",
  example: "Rewrite this procedure in plain steps for a new teller.",
  model: "Rewrite the procedure below as numbered steps for a new teller. Keep every control and dollar limit exactly as written, then list anything you changed or left out.",
  rubric: [
    { id: "reader", title: "Names the reader", hint: "Say who will follow the steps.", signals: [["new teller", "new hire", "trainee", "new employee", "new staff"]] },
    { id: "controls", title: "Protects controls and limits", hint: "Tell it to keep every control and dollar limit as written.", signals: [["control", "limit", "dual"], ["exactly", "unchanged", "as written", "do not change", "keep every"]] },
    { id: "changes", title: "Asks for a list of changes", hint: "Ask it to list anything changed or left out.", signals: [["changed", "left out", "omitted", "differences", "removed"]] },
  ],
  sample: {
    title: "Cash drawer balancing procedure",
    meta: "1 page · fictional procedure",
    pages: [
      { n: 1, section: "Teller operations", heading: "End-of-day balancing", head: ["Step", "Original wording"], rows: [["1", "Drawer to be counted at close of business in the presence of a second employee"], ["2", "Differences in excess of $25 to be reported to the supervisor on the same business day"], ["3", "Differences in excess of $100 require a written explanation"], ["4", "Vault access under dual control at all times"]] },
    ],
  },
  questions: [
    { q: "Is a procedure safe to paste?", a: "Procedures are internal information. In this course that means only a tool your institution has approved for internal documents." },
    { q: "Who approves the rewritten version?", a: "Whoever owns the procedure. The rewrite is a draft; the change list is what the owner reviews." },
    { q: "What if it changes a limit?", a: "That is what the change list is for. Compare each dollar limit and control with the original before anything is published." },
  ],
});

export const spreadsheetSafely = lesson({
  summary: "You will leave with steps for removing account details before you ask AI about a spreadsheet.",
  duration: "6:45",
  wrong: {
    strike: "Here is our delinquency report. What trends do you see?",
    rest: "[Spreadsheet uploaded with member names and account numbers]",
    points: ["Account-level data leaves the bank.", "Trends do not need identities.", "An upload is hard to take back."],
  },
  right: {
    prompt:
      "This table has delinquency counts by product and month, with no account-level data. Describe the three largest changes and show the calculation for each.",
    highlights: ["no account-level data", "show the calculation"],
    points: ["Aggregate first, then ask.", "You can check each calculation.", "No customer record is involved."],
  },
  instruction: "Write the request you would send with the aggregated table.",
  example: "What trends do you see in this delinquency data?",
  model: "This summary table has counts by product and delinquency band with no account-level data. Describe the three largest differences between products and show the calculation for each.",
  rubric: [
    { id: "aggregated", title: "States that the data is aggregated", hint: "Say the table has counts only and no account-level data.", signals: [["aggregate", "no account", "counts by", "summary table", "no names", "de-identified", "totals only"]] },
    { id: "specific", title: "Asks a specific question", hint: "Ask for the largest changes or a comparison.", signals: [["largest", "biggest", "compare", "which product", "month over month", "increase", "decrease"]] },
    { id: "calculation", title: "Asks to see the calculation", hint: "Ask it to show how each figure was calculated.", signals: [["calculation", "show your work", "formula", "how you calculated", "show the math"]] },
  ],
  sample: {
    title: "Delinquency summary",
    meta: "2 pages · fictional portfolio",
    pages: [
      { n: 1, section: "Before", heading: "Account-level extract", head: ["Column", "Example", "What to do"], rows: [["Member name", "J. Ortiz", "Remove"], ["Account number", "100482", "Remove"], ["Product", "Auto", "Keep"], ["Days past due", "47", "Group into bands"], ["Balance", "$8,214", "Sum by group"]] },
      { n: 2, section: "After", heading: "Aggregated table", head: ["Product", "30 to 59 days", "60 to 89 days", "90 days or more"], rows: [["Auto", "42", "17", "9"], ["Card", "65", "21", "12"], ["Personal", "23", "8", "6"]] },
    ],
  },
  questions: [
    { q: "How small can a group be?", a: "This lesson does not set a number. Very small groups can point to one person, so follow your institution's policy on minimum group sizes." },
    { q: "Can the tool do the aggregating?", a: "Not in this lesson. Aggregate in your spreadsheet first, so account-level data never reaches the AI tool." },
    { q: "How do I check the result?", a: "Ask for the calculation behind each figure, as the lesson's request does, and recompute one or two yourself." },
  ],
});

export const explainYourUse = lesson({
  summary: "You will leave with a one-page record of how you use AI, ready to show a manager.",
  duration: "5:30",
  wrong: {
    strike: "I just use it for small things.",
    rest: "[No record of the tool, the data or the checks]",
    points: ["Nobody can tell what data was used.", "There is no evidence that outputs are checked.", "Your manager cannot answer questions about it."],
  },
  right: {
    prompt:
      "Draft a short record of this AI use for my manager: the task, the tool, the data that goes in, the data that never goes in, and how I check the output. Use only what I list below.",
    highlights: ["the data that never goes in", "how I check the output"],
    points: ["The record names the tool and the task.", "It states what stays out.", "It shows a person checks the result."],
  },
  instruction: "Write the request that produces a use-case record from the facts on the sample page.",
  example: "Write a note to my manager about how I use AI.",
  model: "Draft a short record for my manager covering the task, the tool, the data that goes in, the data that never goes in, and how I check the output.",
  rubric: [
    { id: "tool-task", title: "Names the tool and the task", hint: "Ask for the tool and the task to be stated.", signals: [["tool"], ["task", "use case", "what i use it for"]] },
    { id: "data", title: "States what data goes in and what stays out", hint: "Ask for both the data used and the data excluded.", signals: [["data"], ["never", "stays out", "excluded", "does not go", "kept out"]] },
    { id: "check", title: "States how the output is checked", hint: "Ask for the check a person performs.", signals: [["check", "verify", "review"]] },
  ],
  sample: {
    title: "AI use-case record",
    meta: "1 page · fictional example",
    pages: [
      { n: 1, section: "Record", heading: "Summarizing loan packages", head: ["Field", "Entry"], rows: [["Task", "One-page credit briefs from loan packages"], ["Tool", "The institution's approved assistant"], ["Data that goes in", "De-identified packages"], ["Data that never goes in", "Names, tax IDs, account numbers"], ["How output is checked", "Analyst verifies each ratio against the cited page"], ["Owner", "Commercial credit"]], note: "A fictional example. Your institution may have its own inventory form." },
    ],
  },
  questions: [
    { q: "Does my bank need this record?", a: "This lesson does not say what your institution requires. It gives you a clear record to offer. Ask your manager or compliance team what they keep." },
    { q: "How often should I update it?", a: "When the task, the tool or the data changes. The record in this lesson is short so that updating it takes a minute." },
    { q: "Should I list every prompt?", a: "No. The record covers the use, not each prompt. Your prompts live in your workflow library from lesson 10." },
  ],
  sources: ["mrm-2026", "ncua-ai-resource"],
});

export const workflowLibrary = lesson({
  open: true,
  summary: "You will leave with your tools organized into a library you can use every day.",
  duration: "5:15",
  wrong: {
    strike: "I will remember the good prompts.",
    rest: "[Prompts scattered across chats and notes]",
    points: ["Good prompts get lost.", "Colleagues cannot reuse them.", "Nobody knows which ones were checked."],
  },
  right: {
    prompt:
      "Turn each prompt below into a library entry: a name, when to use it, the prompt in my wording, what to remove first, and how to check the result.",
    highlights: ["what to remove first", "how to check the result"],
    points: ["Each entry says when to use it.", "The safety step travels with the prompt.", "The check travels with it too."],
  },
  instruction: "Write the request that turns your saved prompts into library entries.",
  example: "Organize my prompts.",
  model: "Turn each prompt below into an entry with a name, when to use it, what to remove first and how to check the result.",
  rubric: [
    { id: "when", title: "Asks when to use each one", hint: "Ask for a line on when each prompt applies.", signals: [["when to use", "use when", "purpose", "use it for"]] },
    { id: "remove", title: "Keeps the safety step", hint: "Ask for what must be removed before use.", signals: [["remove", "de-identif", "leave out", "take out", "never include"]] },
    { id: "check", title: "Keeps the check", hint: "Ask for how to check each result.", signals: [["check", "verify"]] },
  ],
  sample: {
    title: "Your tools so far",
    meta: "1 page · from this course",
    pages: [
      { n: 1, section: "Toolkit", heading: "Tools to organize", head: ["Tool", "Use when"], rows: [["Four-part prompt", "Any first draft"], ["One-page credit brief", "A long package needs a summary"], ["Verification checklist", "Before an answer leaves your desk"], ["Letter prompts", "Routine requests and follow-ups"], ["Meeting notes to actions", "After any meeting with decisions"]], note: "Your own toolkit replaces this list when accounts are connected." },
    ],
  },
  questions: [
    { q: "Where should the library live?", a: "This course keeps it in your toolkit here. If your team shares one, use a location your institution has approved for internal documents." },
    { q: "Can I share entries with colleagues?", a: "Yes, with the safety step and the check attached, which is why the lesson's request includes both in every entry." },
    { q: "How many entries is enough?", a: "The ones you use weekly. A short library you open is worth more than a long one you do not." },
  ],
});
