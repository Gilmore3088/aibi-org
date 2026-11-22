import type { RegisterEntry } from "./schema";

// Seed entries from planning research (secondary sources, November 2026).
// BP-13 verifies each against the agency's own document, then sets url and lastReviewed.
export const register: RegisterEntry[] = [
  {
    id: "mrm-2026",
    title: "Revised Guidance on Model Risk Management",
    issuer: "Federal Reserve, OCC, FDIC",
    issued: "April 17, 2026",
    status: "in force",
    url: null,
    lastReviewed: null,
  },
  {
    id: "tprm-2023",
    title: "Interagency Guidance on Third-Party Relationships",
    issuer: "Federal Reserve, OCC, FDIC",
    issued: "June 2023",
    status: "in force",
    url: null,
    lastReviewed: null,
  },
  {
    id: "tprm-2026-proposed",
    title: "Proposed third-party risk management guidance",
    issuer: "Federal Reserve, OCC, FDIC, NCUA",
    issued: "September 11, 2026",
    status: "proposed",
    url: null,
    lastReviewed: null,
  },
  {
    id: "ncua-ai-resource",
    title: "Credit Union AI Resource Center",
    issuer: "NCUA",
    issued: "Updated April 2026",
    status: "resource",
    url: null,
    lastReviewed: null,
  },
];
