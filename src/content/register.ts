import type { RegisterEntry } from "./schema";

type Entry = Omit<RegisterEntry, "note"> & { note?: string };

// "Last reviewed" means the title, issuer, date and link were confirmed on the
// issuing agency's own website on that date. It is not a legal review of the content.
export const register: Entry[] = [
  {
    id: "mrm-2026",
    title: "Revised Guidance on Model Risk Management (SR 26-2; OCC Bulletin 2026-13)",
    short: "Model risk management guidance, SR 26-2 (2026)",
    issuer: "Federal Reserve, OCC, FDIC",
    issued: "April 17, 2026",
    status: "in force",
    url: "https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm",
    lastReviewed: "November 21, 2026",
    note: "Replaces the 2011 model risk guidance. The OCC bulletin is at occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html.",
  },
  {
    id: "tprm-2023",
    title: "Interagency Guidance on Third-Party Relationships: Risk Management (SR 23-4)",
    short: "Third-party risk guidance, SR 23-4 (2023)",
    issuer: "Federal Reserve, OCC, FDIC",
    issued: "June 6, 2023",
    status: "in force",
    url: "https://www.federalreserve.gov/supervisionreg/srletters/sr2304.htm",
    lastReviewed: "November 21, 2026",
    note: "The agencies proposed in September 2026 to rescind and replace this guidance. Check the proposed entry below for status.",
  },
  {
    id: "tprm-2026-proposed",
    title: "Proposed Third-Party Risk Management Guidance",
    short: "Proposed third-party risk guidance (2026)",
    issuer: "Federal Reserve, OCC, FDIC, NCUA",
    issued: "September 11, 2026",
    status: "proposed",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20260911a.htm",
    lastReviewed: "November 21, 2026",
    note: "Not final. The comment period closed November 16, 2026.",
  },
  {
    id: "ncua-ai-resource",
    title: "Credit Union Artificial Intelligence Resource Center",
    short: "NCUA AI resource center",
    issuer: "NCUA",
    issued: "Resource page, updated periodically",
    status: "resource",
    url: "https://ncua.gov/regulation-supervision/regulatory-compliance-resources/credit-union-artificial-intelligence-ai-resources",
    lastReviewed: "November 21, 2026",
    note: "A collection of references for credit unions, not a rule.",
  },
];
