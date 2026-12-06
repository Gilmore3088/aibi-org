import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { addUser, as, createDatabase } from "./harness";

let db: PGlite;
let ana: string;
let ben: string;
const me = (id: string) => ({ role: "authenticated" as const, id });

beforeAll(async () => {
  db = await createDatabase();
  ana = await addUser(db, "ana@example.com", { full_name: "Ana Example", institution: "First Sample Bank", role: "Lending" });
  ben = await addUser(db, "ben@example.com");
  await as(db, { role: "service_role" }, "insert into public.enrollments (user_id, course_slug) values ($1, 'ai-foundations-for-bankers')", [ana]);
  await as(db, { role: "service_role" }, "insert into public.lesson_progress (user_id, course_slug, lesson_slug) values ($1, 'c', 'l')", [ana]);
  await as(db, me(ana), "insert into public.value_receipts (user_id, tool_slug, minutes_before, minutes_after, times_per_month) values ($1, 't', 60, 15, 8)", [ana]);
  await as(db, { role: "service_role" }, "insert into public.toolkit (user_id, tool_slug) values ($1, 't')", [ana]);
}, 60_000);

describe("accounts", () => {
  it("creates a profile from the join form details", async () => {
    const rows = await as(db, me(ana), "select full_name, institution, role from public.profiles");
    expect(rows).toEqual([{ full_name: "Ana Example", institution: "First Sample Bank", role: "Lending" }]);
  });

  it("lets a learner read only their own rows", async () => {
    for (const table of ["profiles", "enrollments", "lesson_progress", "toolkit", "value_receipts"]) {
      const mine = await as(db, me(ana), `select * from public.${table}`);
      const theirs = await as(db, me(ben), `select * from public.${table}`);
      expect(mine.length, table).toBe(1);
      // Ben has a profile of his own and nothing else; he never sees Ana's rows.
      expect(theirs.length, table).toBe(table === "profiles" ? 1 : 0);
    }
    expect(await as(db, me(ben), "select * from public.profiles where id = $1", [ana])).toEqual([]);
  });

  it("shows a signed-out visitor nothing", async () => {
    for (const table of ["profiles", "enrollments", "lesson_progress", "toolkit", "value_receipts"]) {
      expect(await as(db, { role: "anon" }, `select * from public.${table}`), table).toEqual([]);
    }
  });

  it("stops a learner writing rows for someone else", async () => {
    await expect(as(db, me(ben), "insert into public.value_receipts (user_id, tool_slug, minutes_before, minutes_after, times_per_month) values ($1, 'x', 1, 1, 1)", [ana])).rejects.toThrow(/row-level security/);
    await as(db, me(ben), "update public.profiles set full_name = 'Changed' where id = $1", [ana]);
    await as(db, me(ben), "delete from public.value_receipts where user_id = $1", [ana]);
    expect(await as(db, me(ana), "select full_name from public.profiles")).toEqual([{ full_name: "Ana Example" }]);
    expect(await as(db, me(ana), "select tool_slug from public.value_receipts")).toHaveLength(1);
  });

  it("stops a learner granting themselves a course", async () => {
    await expect(as(db, me(ben), "insert into public.enrollments (user_id, course_slug) values ($1, 'ai-foundations-for-bankers')", [ben])).rejects.toThrow(/row-level security/);
  });

  it("saves setup answers to the learner's own profile", async () => {
    await as(db, me(ben), "update public.profiles set focus_task = 'Writing letters and emails', weekly_hours = 6 where id = $1", [ben]);
    expect(await as(db, me(ben), "select focus_task, weekly_hours::int as weekly_hours from public.profiles")).toEqual([{ focus_task: "Writing letters and emails", weekly_hours: 6 }]);
    await expect(as(db, me(ben), "update public.profiles set weekly_hours = -1 where id = $1", [ben])).rejects.toThrow(/check constraint/);
  });
});

describe("leads", () => {
  it("keeps one row when the same email asks twice", async () => {
    for (let i = 0; i < 2; i++) await as(db, { role: "service_role" }, "insert into public.leads (email) values ('lead@example.com') on conflict (email) do nothing");
    expect(await as(db, { role: "service_role" }, "select email, source from public.leads")).toEqual([{ email: "lead@example.com", source: "playbooks" }]);
  });
  it("refuses an address that is not lowercase", async () => {
    await expect(as(db, { role: "service_role" }, "insert into public.leads (email) values ('Mixed@Example.com')")).rejects.toThrow(/check constraint/);
  });
  it("is closed to learners and visitors", async () => {
    await expect(as(db, me(ana), "select * from public.leads")).rejects.toThrow(/permission denied/);
    await expect(as(db, { role: "anon" }, "insert into public.leads (email) values ('x@example.com')")).rejects.toThrow(/permission denied/);
  });
});

describe("practice attempts and progress", () => {
  const record = (user: string, passed: boolean, lesson = "l1") =>
    as<{ record_attempt: boolean }>(db, { role: "service_role" }, "select public.record_attempt($1, 'course', $2, 'tool-1', 'my request', '[]'::jsonb, $3, 'keyword')", [user, lesson, passed]);

  it("stores a failed attempt without completing the lesson", async () => {
    expect((await record(ben, false))[0].record_attempt).toBe(false);
    expect(await as(db, me(ben), "select passed from public.attempts where lesson_slug = 'l1'")).toEqual([{ passed: false }]);
    expect(await as(db, me(ben), "select * from public.lesson_progress where lesson_slug = 'l1'")).toEqual([]);
  });

  it("completes the lesson and adds the tool on the first pass, once", async () => {
    expect((await record(ben, true))[0].record_attempt).toBe(true);
    expect((await record(ben, true))[0].record_attempt).toBe(false);
    expect(await as(db, me(ben), "select practice_passed_at is not null as passed, completed_at is not null as done from public.lesson_progress where lesson_slug = 'l1'")).toEqual([{ passed: true, done: true }]);
    expect(await as(db, me(ben), "select tool_slug from public.toolkit")).toEqual([{ tool_slug: "tool-1" }]);
    expect(await as(db, me(ben), "select count(*)::int as n from public.attempts where lesson_slug = 'l1'")).toEqual([{ n: 3 }]);
  });

  it("stops a learner marking a lesson passed themselves", async () => {
    await expect(as(db, me(ben), "select public.record_attempt($1, 'course', 'l2', 'tool-2', 'x', '[]'::jsonb, true, 'keyword')", [ben])).rejects.toThrow(/permission denied/);
    await expect(as(db, me(ben), "insert into public.lesson_progress (user_id, course_slug, lesson_slug, practice_passed_at, completed_at) values ($1, 'course', 'l2', now(), now())", [ben])).rejects.toThrow(/row-level security/);
    await expect(as(db, me(ben), "insert into public.toolkit (user_id, tool_slug) values ($1, 'tool-2')", [ben])).rejects.toThrow(/row-level security/);
    await as(db, me(ben), "update public.lesson_progress set completed_at = null where user_id = $1", [ben]);
    expect(await as(db, me(ben), "select completed_at is not null as done from public.lesson_progress where lesson_slug = 'l1'")).toEqual([{ done: true }]);
  });

  it("keeps attempts private to their author", async () => {
    expect(await as(db, me(ana), "select * from public.attempts")).toEqual([]);
    await expect(as(db, me(ben), "insert into public.attempts (user_id, course_slug, lesson_slug, attempt_text, results, passed, scorer) values ($1, 'c', 'l', 'x', '[]', true, 'ai')", [ben])).rejects.toThrow(/row-level security/);
  });

  it("refuses an attempt longer than 4,000 characters", async () => {
    await expect(as(db, { role: "service_role" }, "select public.record_attempt($1, 'c', 'l', 't', $2, '[]'::jsonb, false, 'keyword')", [ben, "x".repeat(4001)])).rejects.toThrow(/check constraint/);
  });
});

describe("coach usage limit", () => {
  const use = (user: string, limit: number) => as<{ use_coach: boolean }>(db, { role: "service_role" }, "select public.use_coach($1, $2)", [user, limit]).then((r) => r[0].use_coach);
  it("allows calls up to the daily limit and then refuses without counting", async () => {
    expect([await use(ana, 2), await use(ana, 2), await use(ana, 2), await use(ana, 2)]).toEqual([true, true, false, false]);
    expect(await as(db, { role: "service_role" }, "select calls from public.coach_usage where user_id = $1", [ana])).toEqual([{ calls: 2 }]);
  });
  it("counts each learner separately", async () => {
    expect(await use(ben, 2)).toBe(true);
  });
  it("cannot be read, reset or called by a learner", async () => {
    await expect(as(db, me(ana), "select * from public.coach_usage")).rejects.toThrow(/permission denied/);
    await expect(as(db, me(ana), "delete from public.coach_usage")).rejects.toThrow(/permission denied/);
    await expect(as(db, me(ana), "select public.use_coach($1, 1000)", [ana])).rejects.toThrow(/permission denied/);
  });
});

describe("certificates", () => {
  const LESSONS = ["a", "b"];
  const issue = (user: string, name = "Ana Example") =>
    as<{ id: string; full_name: string; is_new: boolean }>(db, { role: "service_role" }, "select id, full_name, is_new from public.issue_certificate($1, 'cert-course', $2, $3)", [user, LESSONS, name]);
  const complete = (user: string, lesson: string) => as(db, { role: "service_role" }, "select public.record_attempt($1, 'cert-course', $2, 'tool-' || $2, 'x', '[]'::jsonb, true, 'keyword')", [user, lesson]);
  let certId: string;

  it("is not issued until every lesson is complete", async () => {
    expect(await issue(ana)).toEqual([]);
    await complete(ana, "a");
    expect(await issue(ana)).toEqual([]);
  });

  it("is issued once, with a stable ID and the name at the time of issue", async () => {
    await complete(ana, "b");
    const first = await issue(ana);
    expect(first).toHaveLength(1);
    expect(first[0]).toMatchObject({ full_name: "Ana Example", is_new: true });
    expect(first[0].id).toMatch(/^AIBI-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/);
    certId = first[0].id;
    expect(await issue(ana, "Changed Name")).toEqual([{ id: certId, full_name: "Ana Example", is_new: false }]);
    expect(await as(db, { role: "service_role" }, "select count(*)::int as n from public.certificates")).toEqual([{ n: 1 }]);
  });

  it("can be verified by anyone holding the ID, and reveals nothing else", async () => {
    const rows = await as(db, { role: "anon" }, "select * from public.verify_certificate($1)", [certId.toLowerCase()]);
    expect(rows).toHaveLength(1);
    expect(Object.keys(rows[0]).sort()).toEqual(["course_slug", "full_name", "issued_at"]);
    expect(await as(db, { role: "anon" }, "select * from public.verify_certificate('AIBI-0000-0000-0000')")).toEqual([]);
    expect(await as(db, { role: "anon" }, "select * from public.verify_certificate('')")).toEqual([]);
    expect(await as(db, { role: "anon" }, "select * from public.certificates")).toEqual([]);
  });

  it("cannot be issued or read by another learner", async () => {
    await expect(as(db, me(ben), "select * from public.issue_certificate($1, 'cert-course', $2, 'Ben')", [ben, LESSONS])).rejects.toThrow(/permission denied/);
    await expect(as(db, me(ben), "insert into public.certificates (id, user_id, course_slug, full_name) values ('AIBI-FAKE', $1, 'cert-course', 'Ben')", [ben])).rejects.toThrow(/row-level security/);
    expect(await as(db, me(ben), "select * from public.certificates")).toEqual([]);
    expect(await as(db, me(ana), "select id from public.certificates")).toEqual([{ id: certId }]);
  });
});
