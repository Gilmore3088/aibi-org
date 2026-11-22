import { describe, expect, it } from "vitest";
import { playbooksEmail, receiptEmail, signInEmail } from "./templates";

describe("email templates", () => {
  it("includes the link in text and html", () => {
    const e = signInEmail("https://example.com/auth?token=abc");
    expect(e.text).toContain("https://example.com/auth?token=abc");
    expect(e.html).toContain('href="https://example.com/auth?token=abc"');
  });
  it("escapes html in supplied values", () => {
    const e = receiptEmail({ course: "<b>X</b>", amount: "$1", date: "today", orderId: "1", startUrl: "https://example.com" });
    expect(e.html).not.toContain("<b>X</b>");
  });
  it("lists every playbook", () => {
    const e = playbooksEmail([{ title: "A", url: "https://example.com/a" }, { title: "B", url: "https://example.com/b" }]);
    expect(e.text).toContain("A: https://example.com/a");
    expect(e.text).toContain("B: https://example.com/b");
  });
});
