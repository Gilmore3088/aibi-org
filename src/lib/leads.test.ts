import { describe, expect, it, vi } from "vitest";
import { captureLead, type LeadStore } from "./leads";

function setup(options: { lastSentAt?: Date | null; sent?: boolean; added?: boolean; store?: boolean } = {}) {
  const store: LeadStore = {
    save: vi.fn(async () => ({ lastSentAt: options.lastSentAt ?? null })),
    markSent: vi.fn(async () => undefined),
    markListed: vi.fn(async () => undefined),
  };
  const send = vi.fn(async () => ({ sent: options.sent ?? true }));
  const addToList = vi.fn(async () => ({ added: options.added ?? true }));
  return { store, send, addToList, deps: { store: options.store === false ? null : store, send, addToList, now: () => new Date("2026-11-22T12:00:00Z") } };
}

describe("captureLead", () => {
  it("stores the lead, sends one email and adds the contact to the list", async () => {
    const t = setup();
    expect(await captureLead("  Ana@Example.COM ", t.deps)).toEqual({ ok: true, emailed: true, stored: true, listed: true, repeat: false });
    expect(t.store.save).toHaveBeenCalledWith("ana@example.com");
    expect(t.send).toHaveBeenCalledTimes(1);
    expect(t.store.markSent).toHaveBeenCalledWith("ana@example.com");
    expect(t.addToList).toHaveBeenCalledWith("ana@example.com");
  });

  it("rejects an invalid email and does nothing", async () => {
    for (const bad of ["", "not-an-email", "a@b", null, 42, "x".repeat(250) + "@example.com"]) {
      const t = setup();
      expect(await captureLead(bad, t.deps)).toEqual({ ok: false, error: "invalid-email" });
      expect(t.store.save).not.toHaveBeenCalled();
      expect(t.send).not.toHaveBeenCalled();
      expect(t.addToList).not.toHaveBeenCalled();
    }
  });

  it("does not send a second email within ten minutes", async () => {
    const t = setup({ lastSentAt: new Date("2026-11-22T11:55:00Z") });
    expect(await captureLead("ana@example.com", t.deps)).toMatchObject({ ok: true, emailed: true, repeat: true });
    expect(t.send).not.toHaveBeenCalled();
  });

  it("sends again after the window has passed", async () => {
    const t = setup({ lastSentAt: new Date("2026-11-22T11:00:00Z") });
    expect(await captureLead("ana@example.com", t.deps)).toMatchObject({ repeat: false, emailed: true });
    expect(t.send).toHaveBeenCalledTimes(1);
  });

  it("reports honestly when email is not connected", async () => {
    const t = setup({ sent: false, added: false, store: false });
    expect(await captureLead("ana@example.com", t.deps)).toEqual({ ok: true, emailed: false, stored: false, listed: false, repeat: false });
  });

  it("still sends the email when the database is down", async () => {
    const t = setup();
    t.store.save = vi.fn(async () => { throw new Error("database unavailable"); });
    expect(await captureLead("ana@example.com", t.deps)).toMatchObject({ ok: true, emailed: true, stored: false });
    expect(t.store.markSent).not.toHaveBeenCalled();
  });
});
