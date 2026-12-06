import { describe, expect, it } from "vitest";
import { features, isDemo, parseEnv } from "./env";

describe("env", () => {
  it("accepts an empty environment and reports demo mode", () => {
    const e = parseEnv({});
    expect(isDemo(e)).toBe(true);
    expect(Object.values(features(e)).every((v) => v === false)).toBe(true);
  });
  it("treats blank values as unset", () => {
    expect(parseEnv({ RESEND_API_KEY: "" }).RESEND_API_KEY).toBeUndefined();
  });
  it("rejects a malformed URL", () => {
    expect(() => parseEnv({ NEXT_PUBLIC_SUPABASE_URL: "not a url" })).toThrow();
  });
  it("counts video as connected only with both parts of the signing key", () => {
    expect(features(parseEnv({ MUX_SIGNING_KEY_ID: "k" })).video).toBe(false);
    expect(features(parseEnv({ MUX_SIGNING_KEY_ID: "k", MUX_SIGNING_PRIVATE_KEY: "cGVt" })).video).toBe(true);
  });
  it("turns a feature on only when all its variables are set", () => {
    expect(features(parseEnv({ RESEND_API_KEY: "x" })).email).toBe(false);
    expect(features(parseEnv({ RESEND_API_KEY: "x", EMAIL_FROM: "a@b.co" })).email).toBe(true);
  });
});
