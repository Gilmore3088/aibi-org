/**
 * A small stand-in for Supabase, for end-to-end tests only.
 * It speaks enough of the sign-in and data protocols for the app's own client
 * library to work, and stores data in an in-memory Postgres running the real
 * migrations with row-level security. It is not the hosted service: it proves
 * the app's wiring and the SQL, not Supabase's own behaviour or email delivery.
 */
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { createHmac, randomBytes } from "node:crypto";
import type { PGlite } from "@electric-sql/pglite";
import { createDatabase } from "../db/harness";

const PORT = Number(process.env.FAKE_SUPABASE_PORT ?? 54329);
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "test-service-key";
const IDENT = /^[a-z_][a-z0-9_]*$/;

type User = { id: string; email: string; user_metadata: Record<string, unknown> };
const tokens = new Map<string, string>(); // access token -> user id
const refresh = new Map<string, string>();
const links = new Map<string, { hash: string; userId: string }>(); // email -> latest sign-in link
const outboxLog: { email: string; redirect: string | null }[] = [];
// Calls the app made to other services (email, mailing list, payments, AI), recorded for tests to inspect.
const calls: { service: string; path: string; auth: string; body: unknown }[] = [];

// --- Stripe stand-in: creates checkout sessions, shows a one-button pay page, and sends the signed webhook. ---
const APP = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3211";
const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET ?? "whsec_test";
type Session = Record<string, unknown> & { id: string; success_url: string; cancel_url: string };
const sessions = new Map<string, Session>();
let webhooksOn = true;
const idempotent = new Map<string, Session>();

function parseForm(text: string) {
  const out: Record<string, unknown> = {};
  for (const [rawKey, value] of new URLSearchParams(text)) {
    const keys = rawKey.replace(/\]/g, "").split("[");
    let node = out;
    keys.forEach((k, i) => {
      if (i === keys.length - 1) node[k] = value;
      else node = (node[k] ??= {}) as Record<string, unknown>;
    });
  }
  return out;
}
async function readText(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString("utf8");
}
async function deliverWebhook(session: Session, options: { secret?: string } = {}) {
  const payload = JSON.stringify({ id: `evt_${session.id}`, type: "checkout.session.completed", data: { object: session } });
  const time = Math.floor(Date.now() / 1000);
  const signature = `t=${time},v1=${createHmac("sha256", options.secret ?? WEBHOOK_SECRET).update(`${time}.${payload}`).digest("hex")}`;
  const response = await fetch(`${APP}/api/stripe/webhook`, { method: "POST", headers: { "stripe-signature": signature, "Content-Type": "application/json" }, body: payload });
  return { status: response.status, body: await response.json().catch(() => null) };
}
async function stripe(req: IncomingMessage, res: ServerResponse, url: URL) {
  const path = url.pathname.replace("/stripe", "");
  if (path === "/v1/checkout/sessions" && req.method === "POST") {
    const form = parseForm(await readText(req));
    const key = String(req.headers["idempotency-key"] ?? "");
    const repeat = key ? idempotent.get(key) : undefined;
    if (repeat) return send(res, 200, repeat);
    const id = `cs_test_${sessions.size + 1}_${randomBytes(4).toString("hex")}`;
    const session = { ...form, id, url: `http://127.0.0.1:${PORT}/stripe/pay/${id}`, payment_status: "unpaid", amount_total: null, currency: null, customer_details: null } as unknown as Session;
    sessions.set(id, session);
    if (key) idempotent.set(key, session);
    calls.push({ service: "stripe", path, auth: bearer(req), body: form });
    return send(res, 200, session);
  }
  const lookup = path.match(/^\/v1\/checkout\/sessions\/([^/]+)$/);
  if (lookup && req.method === "GET") {
    const session = sessions.get(lookup[1]);
    return session ? send(res, 200, session) : send(res, 404, { error: { message: "No such checkout session" } });
  }
  const pay = path.match(/^\/pay\/([^/]+)(\/confirm)?$/);
  const session = pay ? sessions.get(pay[1]) : undefined;
  if (pay && session && !pay[2]) {
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(`<!doctype html><title>Test checkout</title><h1>Test checkout</h1><form method="post" action="/stripe/pay/${session.id}/confirm"><button>Pay</button></form><a href="${session.cancel_url}">Cancel</a>`);
  }
  if (pay && session && pay[2] && req.method === "POST") {
    Object.assign(session, { payment_status: "paid", amount_total: 19900, currency: "usd", customer_details: { email: session.customer_email ?? null } });
    if (webhooksOn) await deliverWebhook(session);
    res.writeHead(303, { Location: session.success_url.replace("{CHECKOUT_SESSION_ID}", session.id) });
    return res.end();
  }
  return send(res, 404, { error: { message: `fake stripe: ${req.method} ${path} not implemented` } });
}

let db: PGlite;
let queue: Promise<unknown> = Promise.resolve();
/** The database has one connection, so statements that switch role run one at a time. */
function exclusive<T>(job: () => Promise<T>): Promise<T> {
  const run = queue.then(job, job);
  queue = run.catch(() => undefined);
  return run;
}

type Who = { role: "anon" | "service_role" } | { role: "authenticated"; id: string };
function query(who: Who | "admin", sql: string, params: unknown[] = []) {
  return exclusive(async () => {
    if (who === "admin") return (await db.query<Record<string, unknown>>(sql, params)).rows;
    await db.exec(`set role ${who.role}; select set_config('request.jwt.claim.sub', '${who.role === "authenticated" ? who.id : ""}', false);`);
    try {
      return (await db.query<Record<string, unknown>>(sql, params)).rows;
    } finally {
      await db.exec("reset role; select set_config('request.jwt.claim.sub', '', false);");
    }
  });
}

const b64 = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
function session(user: User) {
  const expires = Math.floor(Date.now() / 1000) + 3600;
  const access = `${b64({ alg: "none", typ: "JWT" })}.${b64({ sub: user.id, email: user.email, role: "authenticated", aud: "authenticated", exp: expires })}.${randomBytes(8).toString("hex")}`;
  const renew = randomBytes(12).toString("hex");
  tokens.set(access, user.id);
  refresh.set(renew, user.id);
  return { access_token: access, token_type: "bearer", expires_in: 3600, expires_at: expires, refresh_token: renew, user: publicUser(user) };
}
const publicUser = (u: User) => ({ id: u.id, aud: "authenticated", role: "authenticated", email: u.email, user_metadata: u.user_metadata, app_metadata: {}, created_at: new Date(0).toISOString() });

async function userById(id: string): Promise<User | undefined> {
  const rows = await query("admin", "select id, email, raw_user_meta_data from auth.users where id = $1", [id]);
  return rows[0] ? { id: String(rows[0].id), email: String(rows[0].email), user_metadata: rows[0].raw_user_meta_data as Record<string, unknown> } : undefined;
}

function bearer(req: IncomingMessage) {
  return (req.headers.authorization ?? "").replace(/^Bearer /i, "");
}
function whoIs(req: IncomingMessage): Who {
  const token = bearer(req);
  if (token === SERVICE_KEY || req.headers.apikey === SERVICE_KEY) return { role: "service_role" };
  const id = tokens.get(token);
  return id ? { role: "authenticated", id } : { role: "anon" };
}

function send(res: ServerResponse, status: number, body?: unknown) {
  res.writeHead(status, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "*" });
  res.end(body === undefined ? "" : JSON.stringify(body));
}
async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : {};
}
const ident = (name: string) => {
  if (!IDENT.test(name)) throw Object.assign(new Error(`bad identifier ${name}`), { status: 400 });
  return name;
};

async function auth(req: IncomingMessage, res: ServerResponse, url: URL) {
  const path = url.pathname.replace("/auth/v1", "");
  if (path === "/otp" && req.method === "POST") {
    const body = (await readJson(req)) as { email: string; data?: Record<string, unknown>; create_user?: boolean };
    const email = body.email.toLowerCase();
    let rows = await query("admin", "select id from auth.users where email = $1", [email]);
    if (rows.length === 0) {
      if (body.create_user === false) return send(res, 422, { code: "otp_disabled", msg: "Signups not allowed for otp" });
      rows = await query("admin", "insert into auth.users (email, raw_user_meta_data) values ($1, $2) returning id", [email, JSON.stringify(body.data ?? {})]);
    }
    links.set(email, { hash: randomBytes(16).toString("hex"), userId: String(rows[0].id) });
    outboxLog.push({ email, redirect: url.searchParams.get("redirect_to") });
    return send(res, 200, {});
  }
  if (path === "/verify" && req.method === "POST") {
    const body = (await readJson(req)) as { token_hash?: string };
    const found = [...links.entries()].find(([, link]) => link.hash === body.token_hash);
    if (!found) return send(res, 403, { code: "otp_expired", msg: "Email link is invalid or has expired" });
    links.delete(found[0]); // a link works once
    const user = await userById(found[1].userId);
    return user ? send(res, 200, session(user)) : send(res, 403, { code: "user_not_found", msg: "No user" });
  }
  if (path === "/user" && req.method === "GET") {
    const id = tokens.get(bearer(req));
    const user = id ? await userById(id) : undefined;
    return user ? send(res, 200, publicUser(user)) : send(res, 401, { code: "bad_jwt", msg: "invalid JWT" });
  }
  if (path === "/token" && url.searchParams.get("grant_type") === "refresh_token") {
    const body = (await readJson(req)) as { refresh_token?: string };
    const id = refresh.get(body.refresh_token ?? "");
    const user = id ? await userById(id) : undefined;
    return user ? send(res, 200, session(user)) : send(res, 400, { code: "refresh_token_not_found", msg: "Invalid Refresh Token" });
  }
  if (path === "/logout") {
    tokens.delete(bearer(req));
    return send(res, 204);
  }
  return send(res, 404, { msg: `fake auth: ${req.method} ${path} not implemented` });
}

function filters(url: URL, start = 1) {
  const clauses: string[] = [];
  const params: unknown[] = [];
  for (const [key, value] of url.searchParams) {
    if (["select", "on_conflict", "order", "limit", "columns"].includes(key)) continue;
    const column = ident(key);
    const [op, ...rest] = value.split(".");
    const operand = rest.join(".");
    if (op === "eq") { params.push(operand); clauses.push(`${column}::text = $${start + params.length - 1}`); }
    else if (op === "neq") { params.push(operand); clauses.push(`${column}::text <> $${start + params.length - 1}`); }
    else if (op === "is" && operand === "null") clauses.push(`${column} is null`);
    else if (op === "not" && operand === "is.null") clauses.push(`${column} is not null`);
    else if (op === "in") { const list = operand.replace(/^\(|\)$/g, "").split(",").map((v) => v.replace(/^"|"$/g, "")); params.push(list); clauses.push(`${column}::text = any($${start + params.length - 1})`); }
    else throw Object.assign(new Error(`fake rest: filter ${op} not implemented`), { status: 400 });
  }
  return { where: clauses.length ? ` where ${clauses.join(" and ")}` : "", params };
}

async function rest(req: IncomingMessage, res: ServerResponse, url: URL) {
  const who = whoIs(req);
  const prefer = String(req.headers.prefer ?? "");
  const wantsObject = String(req.headers.accept ?? "").includes("vnd.pgrst.object");
  const reply = (rows: Record<string, unknown>[], status = 200) => {
    if (!wantsObject) return send(res, status, rows);
    if (rows.length !== 1) return send(res, 406, { code: "PGRST116", message: "JSON object requested, multiple (or no) rows returned", details: `The result contains ${rows.length} rows`, hint: null });
    return send(res, status, rows[0]);
  };
  const name = url.pathname.replace("/rest/v1/", "");
  if (name.startsWith("rpc/")) {
    const args = (await readJson(req)) as Record<string, unknown>;
    const keys = Object.keys(args).map(ident);
    const rows = await query(who, `select * from public.${ident(name.slice(4))}(${keys.map((k, i) => `${k} => $${i + 1}`).join(", ")})`, keys.map((k) => args[k]));
    return reply(rows);
  }
  const table = `public.${ident(name)}`;
  const select = (url.searchParams.get("select") ?? "*").split(",").map((c) => (c.trim() === "*" ? "*" : ident(c.trim()))).join(", ");
  if (req.method === "GET" || req.method === "HEAD") {
    const f = filters(url);
    const order = url.searchParams.get("order");
    const orderSql = order ? ` order by ${order.split(",").map((o) => { const [c, dir] = o.split("."); return `${ident(c)} ${dir === "desc" ? "desc" : "asc"}`; }).join(", ")}` : "";
    const limit = url.searchParams.get("limit");
    return reply(await query(who, `select ${select} from ${table}${f.where}${orderSql}${limit ? ` limit ${Number(limit)}` : ""}`, f.params));
  }
  const returning = prefer.includes("return=representation") ? ` returning ${select}` : "";
  if (req.method === "POST") {
    const body = await readJson(req);
    const rows = (Array.isArray(body) ? body : [body]) as Record<string, unknown>[];
    const columns = Object.keys(rows[0]).map(ident);
    const params: unknown[] = [];
    const values = rows.map((row) => `(${columns.map((c) => { params.push(row[c] !== null && typeof row[c] === "object" ? JSON.stringify(row[c]) : row[c]); return `$${params.length}`; }).join(", ")})`).join(", ");
    const conflict = url.searchParams.get("on_conflict");
    let onConflict = "";
    if (prefer.includes("resolution=ignore-duplicates")) onConflict = ` on conflict${conflict ? ` (${conflict.split(",").map(ident).join(", ")})` : ""} do nothing`;
    else if (prefer.includes("resolution=merge-duplicates") && conflict) onConflict = ` on conflict (${conflict.split(",").map(ident).join(", ")}) do update set ${columns.map((c) => `${c} = excluded.${c}`).join(", ")}`;
    const result = await query(who, `insert into ${table} (${columns.join(", ")}) values ${values}${onConflict}${returning}`, params);
    return returning ? reply(result, 201) : send(res, 201);
  }
  if (req.method === "PATCH") {
    const body = (await readJson(req)) as Record<string, unknown>;
    const columns = Object.keys(body).map(ident);
    const f = filters(url, columns.length + 1);
    const result = await query(who, `update ${table} set ${columns.map((c, i) => `${c} = $${i + 1}`).join(", ")}${f.where}${returning}`, [...columns.map((c) => body[c]), ...f.params]);
    return returning ? reply(result) : send(res, 204);
  }
  if (req.method === "DELETE") {
    const f = filters(url);
    const result = await query(who, `delete from ${table}${f.where}${returning}`, f.params);
    return returning ? reply(result) : send(res, 204);
  }
  return send(res, 405, { message: "method not allowed" });
}

async function testApi(req: IncomingMessage, res: ServerResponse, url: URL) {
  if (url.pathname === "/__test/health") return send(res, 200, { ok: true });
  if (url.pathname === "/__test/link") {
    const link = links.get((url.searchParams.get("email") ?? "").toLowerCase());
    const sent = [...outboxLog].reverse().find((o) => o.email === (url.searchParams.get("email") ?? "").toLowerCase());
    return link ? send(res, 200, { token_hash: link.hash, redirect: sent?.redirect ?? null }) : send(res, 404, { message: "no link sent" });
  }
  if (url.pathname === "/__test/stripe/webhooks") {
    webhooksOn = url.searchParams.get("on") !== "0";
    return send(res, 200, { webhooksOn });
  }
  if (url.pathname === "/__test/stripe/replay") {
    const session = [...sessions.values()].find((x) => x.client_reference_id === url.searchParams.get("user")) ?? [...sessions.values()].pop();
    if (!session) return send(res, 404, { message: "no session" });
    return send(res, 200, await deliverWebhook(session, { secret: url.searchParams.get("secret") ?? undefined }));
  }
  if (url.pathname === "/__test/calls") {
    const service = url.searchParams.get("service");
    return send(res, 200, calls.filter((c) => !service || c.service === service));
  }
  if (url.pathname === "/__test/sql" && req.method === "POST") {
    const body = (await readJson(req)) as { sql: string; params?: unknown[] };
    return send(res, 200, await query("admin", body.sql, body.params ?? []));
  }
  return send(res, 404, {});
}

async function main() {
  db = await createDatabase();
  createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", `http://127.0.0.1:${PORT}`);
      if (req.method === "OPTIONS") return send(res, 204);
      if (url.pathname.startsWith("/auth/v1/")) return await auth(req, res, url);
      if (url.pathname.startsWith("/rest/v1/")) return await rest(req, res, url);
      if (url.pathname.startsWith("/__test/")) return await testApi(req, res, url);
      if (url.pathname.startsWith("/stripe/")) return await stripe(req, res, url);
      if (url.pathname === "/resend/emails" && req.method === "POST") {
        calls.push({ service: "resend", path: url.pathname, auth: bearer(req), body: await readJson(req) });
        return send(res, 200, { id: `email_${calls.length}` });
      }
      if (url.pathname === "/mailerlite/api/subscribers" && req.method === "POST") {
        calls.push({ service: "mailerlite", path: url.pathname, auth: bearer(req), body: await readJson(req) });
        return send(res, 200, { data: { id: String(calls.length) } });
      }
      return send(res, 404, { message: "not found" });
    } catch (error) {
      const e = error as { status?: number; code?: string; message?: string };
      // 42501 is Postgres "insufficient privilege", which is what a row-level security refusal raises.
      send(res, e.status ?? (e.code === "42501" ? 403 : 400), { code: e.code ?? "fake", message: e.message ?? "error", details: null, hint: null });
    }
  }).listen(PORT, "127.0.0.1", () => console.log(`fake supabase on ${PORT}`));
}

main();
