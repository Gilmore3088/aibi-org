import { describe, expect, it } from "vitest";
import { formatHours, hoursSavedPerMonth } from "./value";

describe("hoursSavedPerMonth", () => {
  it("multiplies minutes saved by frequency", () => {
    expect(hoursSavedPerMonth({ before: 60, after: 15, perMonth: 8 })).toBe(6);
  });
  it("never goes below zero", () => {
    expect(hoursSavedPerMonth({ before: 10, after: 30, perMonth: 4 })).toBe(0);
  });
  it("treats bad input as zero", () => {
    expect(hoursSavedPerMonth({ before: Number.NaN, after: 5, perMonth: 4 })).toBe(0);
    expect(hoursSavedPerMonth({ before: 60, after: 5, perMonth: -1 })).toBe(0);
  });
  it("formats to one decimal", () => {
    expect(formatHours(6)).toBe("6.0");
  });
});
