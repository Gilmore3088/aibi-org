import type { Playbook } from "./schema";

export const playbooks: Playbook[] = [
  { slug: "acceptable-use-policy", kind: "Template", title: "AI acceptable-use policy template", summary: "A starting policy your institution can adapt." },
  { slug: "never-paste", kind: "Desk reference", title: "What never to paste into an AI tool", summary: "A one-page desk reference for every employee." },
  { slug: "lender-prompts", kind: "Prompt set", title: "Prompt pack for lenders", summary: "Tested prompts for memos, summaries and letters." },
];
