import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";

/**
 * A Postgres database in memory with the parts of Supabase the migrations rely on:
 * the auth.users table, auth.uid(), and the anon, authenticated and service_role roles.
 * It proves the SQL and the row-level security rules. It does not prove the hosted service.
 */
const SUPABASE_STUB = `
  create schema auth;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text unique, raw_user_meta_data jsonb not null default '{}');
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  grant usage on schema public, auth to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`;

const DIR = join(process.cwd(), "supabase", "migrations");

export async function createDatabase() {
  const db = new PGlite();
  await db.exec(SUPABASE_STUB);
  for (const file of readdirSync(DIR).filter((f) => f.endsWith(".sql")).sort()) {
    await db.exec(readFileSync(join(DIR, file), "utf8"));
  }
  return db;
}

export async function addUser(db: PGlite, email: string, meta: Record<string, string> = {}) {
  const result = await db.query<{ id: string }>("insert into auth.users (email, raw_user_meta_data) values ($1, $2) returning id", [email, JSON.stringify(meta)]);
  return result.rows[0].id;
}

type Who = { role: "anon" } | { role: "service_role" } | { role: "authenticated"; id: string };

/** Runs one statement as a signed-in learner, a signed-out visitor, or the server. */
export async function as<T = Record<string, unknown>>(db: PGlite, who: Who, sql: string, params: unknown[] = []) {
  await db.exec(`set role ${who.role}; select set_config('request.jwt.claim.sub', '${who.role === "authenticated" ? who.id : ""}', false);`);
  try {
    return (await db.query<T>(sql, params)).rows;
  } finally {
    await db.exec("reset role; select set_config('request.jwt.claim.sub', '', false);");
  }
}
