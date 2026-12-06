import { NextResponse } from "next/server";
import { playbooks } from "@/lib/content";
import { sendEmail } from "@/lib/email/send";
import { playbooksEmail } from "@/lib/email/templates";
import { siteUrl } from "@/lib/env";
import { captureLead, type LeadStore } from "@/lib/leads";
import { addToPlaybookList } from "@/lib/mailerlite";
import { createAdminClient } from "@/lib/supabase/admin";

function leadStore(): LeadStore | null {
  const db = createAdminClient();
  if (!db) return null;
  return {
    async save(email) {
      // ignoreDuplicates keeps the first row, so asking twice never creates a second lead.
      const insert = await db.from("leads").upsert({ email }, { onConflict: "email", ignoreDuplicates: true });
      if (insert.error) throw new Error(insert.error.message);
      const row = await db.from("leads").select("last_sent_at").eq("email", email).maybeSingle();
      if (row.error) throw new Error(row.error.message);
      return { lastSentAt: row.data?.last_sent_at ? new Date(row.data.last_sent_at) : null };
    },
    async markSent(email) {
      await db.from("leads").update({ last_sent_at: new Date().toISOString() }).eq("email", email);
    },
    async markListed(email) {
      await db.from("leads").update({ list_synced_at: new Date().toISOString() }).eq("email", email);
    },
  };
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; company?: unknown } | null;
  // "company" is a hidden field people never see. Automated form-fillers complete it; answer as if it worked.
  if (body?.company) return NextResponse.json({ ok: true, emailed: true });
  const links = playbooks.map((p) => ({ title: p.title, url: `${siteUrl()}/downloads/playbooks/${p.slug}.pdf` }));
  const outcome = await captureLead(body?.email, {
    store: leadStore(),
    send: (email) => sendEmail(email, playbooksEmail(links)),
    addToList: (email) => addToPlaybookList(email),
  });
  if (!outcome.ok) return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  return NextResponse.json({ ok: true, emailed: outcome.emailed });
}
