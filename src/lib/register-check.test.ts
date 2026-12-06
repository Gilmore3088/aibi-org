import { describe, expect, it } from "vitest";
import { courses, register, tools } from "./content";
import { checkCitations, checkRegister, daysSinceReview, isAgencyUrl, regulatoryTerms, reviewIsDue } from "./register-check";

const today = new Date("2026-11-22T12:00:00Z");
const entry = register[0];

describe("register entries", () => {
  it("every shipped entry links to the issuing agency's own site and has been reviewed", () => {
    expect(checkRegister(register, today)).toEqual({ errors: [], due: [] });
    for (const e of register) expect(isAgencyUrl(e.url), e.id).toBe(true);
  });
  it("rejects links that are not on an agency site", () => {
    for (const url of ["https://www.lawfirm-blog.com/sr-26-2", "http://www.federalreserve.gov/x", "https://federalreserve.gov.example.com/x", "not a url", null]) expect(isAgencyUrl(url), String(url)).toBe(false);
    expect(checkRegister([{ ...entry, url: "https://example.com/summary" }], today).errors[0]).toContain("issuing agency's own website");
  });
  it("rejects an entry that was never reviewed or has an unreadable date", () => {
    expect(checkRegister([{ ...entry, lastReviewed: null }], today).errors).toHaveLength(1);
    expect(checkRegister([{ ...entry, lastReviewed: "last week" }], today).errors).toHaveLength(1);
    expect(checkRegister([{ ...entry, lastReviewed: "December 25, 2026" }], today).errors[0]).toContain("in the future");
  });
  it("reports an entry past its review date", () => {
    expect(daysSinceReview({ lastReviewed: "November 21, 2026" }, today)).toBe(1);
    const report = checkRegister(register, new Date("2027-03-01T12:00:00Z"));
    expect(report.errors).toEqual([]);
    expect(report.due).toHaveLength(register.length);
    expect(report.due[0]).toMatch(/last reviewed 100 days ago/);
    expect(reviewIsDue(entry, new Date("2027-02-19T12:00:00Z"))).toBe(false);
    expect(reviewIsDue(entry, new Date("2027-02-21T12:00:00Z"))).toBe(true);
  });
});

describe("citations", () => {
  it("finds no uncited regulatory wording in the shipped lessons", () => {
    expect(checkCitations(courses, tools)).toEqual([]);
  });
  it("fails a lesson that makes a regulatory claim without a citation", () => {
    const c = courses[0];
    const uncited = { ...c.lessons[1], body: { ...c.lessons[1].body, summary: "Examiners expect a written record of every AI use.", sources: [] } };
    const problems = checkCitations([{ ...c, lessons: [uncited] }], tools);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("first-draft-prompt");
    expect(problems[0]).toContain("examiners");
  });
  it("passes the same lesson once it cites a register entry", () => {
    const c = courses[0];
    const cited = { ...c.lessons[1], body: { ...c.lessons[1].body, summary: "Examiners expect a written record of every AI use.", sources: ["mrm-2026"] } };
    expect(checkCitations([{ ...c, lessons: [cited] }], tools)).toEqual([]);
  });
  it("also reads the lesson's tool", () => {
    const c = courses[0];
    const lesson = c.lessons[1];
    const tool = { ...tools.find((t) => t.slug === lesson.tool)!, checks: ["Required by OCC guidance."] };
    expect(checkCitations([{ ...c, lessons: [lesson] }], [tool])[0]).toContain("occ");
  });
  it("recognises regulatory wording and ignores ordinary words", () => {
    expect(regulatoryTerms("The FDIC and the Federal Reserve issued SR 26-2. Regulation Z applies by law.")).toEqual(["fdic", "federal reserve", "sr 26-2", "regulation", "by law"]);
    expect(regulatoryTerms("Follow your institution's policy. Check every figure against the source before it goes in a file.")).toEqual([]);
  });
});
