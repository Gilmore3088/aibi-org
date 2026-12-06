import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/supabase/server", () => ({ createClient: async () => null }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));

import { getUser, isProtected, safeNext, signInHref } from "./auth";

describe("route protection", () => {
  it("protects the signed-in pages", () => {
    for (const p of ["/hub", "/welcome", "/toolkit/credit-brief", "/certificate/x", "/learn/c/l/practice", "/learn/c/l/takeaway"]) expect(isProtected(p), p).toBe(true);
  });
  it("leaves public pages and lesson previews open", () => {
    for (const p of ["/", "/courses/x", "/search", "/sources", "/join", "/sign-in", "/learn/c/l", "/verify/abc", "/hubcap"]) expect(isProtected(p), p).toBe(false);
  });
});

describe("safeNext", () => {
  it("keeps paths on this site", () => {
    expect(safeNext("/welcome?course=x")).toBe("/welcome?course=x");
  });
  it("rejects addresses that leave the site", () => {
    for (const bad of ["https://evil.example", "//evil.example", "/\\evil.example", "javascript:alert(1)", "/a?u=http://x", "", null, undefined]) expect(safeNext(bad)).toBe("/hub");
  });
  it("builds a sign-in link that returns to the page", () => {
    expect(signInHref("/toolkit/credit-brief")).toBe("/sign-in?next=%2Ftoolkit%2Fcredit-brief");
  });
});

describe("demo mode", () => {
  it("has no user when accounts are not connected", async () => {
    expect(await getUser()).toBeNull();
  });
});
