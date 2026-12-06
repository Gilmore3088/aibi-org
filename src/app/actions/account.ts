"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { safeNext } from "@/lib/auth-paths";
import { getCourse, lessonHref } from "@/lib/content";
import { env } from "@/lib/env";
import { isFree } from "@/lib/learner-state";
import { createClient } from "@/lib/supabase/server";

const email = z.string().trim().toLowerCase().email().max(254);
const joinForm = z.object({
  email,
  name: z.string().trim().min(1).max(120),
  institution: z.string().trim().min(1).max(160),
  role: z.string().trim().max(60).default(""),
  course: z.string().trim().max(80).default(""),
});

async function siteOrigin() {
  return env.NEXT_PUBLIC_SITE_URL ?? (await headers()).get("origin") ?? "http://localhost:3000";
}

const field = (form: FormData, name: string) => String(form.get(name) ?? "");

/** Where a learner goes after setup: checkout for an unowned paid course, otherwise the first lesson. */
function welcomeHref(course: string) {
  return course && getCourse(course) ? `/welcome?course=${course}` : "/welcome";
}

async function sendLink(address: string, next: string, data?: Record<string, string>) {
  const supabase = await createClient();
  if (!supabase) return { demo: true as const };
  const { error } = await supabase.auth.signInWithOtp({
    email: address,
    options: { emailRedirectTo: `${await siteOrigin()}/auth/callback?next=${encodeURIComponent(next)}`, data },
  });
  return { demo: false as const, error };
}

export async function join(form: FormData) {
  const parsed = joinForm.safeParse({ email: field(form, "email"), name: field(form, "name"), institution: field(form, "institution"), role: field(form, "role"), course: field(form, "course") });
  const back = (code: string) => `/join?error=${code}${field(form, "course") ? `&course=${encodeURIComponent(field(form, "course"))}` : ""}`;
  if (!parsed.success) redirect(back("fields"));
  const { email: address, name, institution, role, course } = parsed.data;
  const next = welcomeHref(course);
  const result = await sendLink(address, next, { full_name: name, institution, role });
  if (result.demo) redirect(next);
  if (result.error) redirect(back(result.error.status === 429 ? "rate" : "send"));
  redirect(`/sign-in?sent=${encodeURIComponent(address)}`);
}

export async function signIn(form: FormData) {
  const next = safeNext(field(form, "next"));
  const parsed = email.safeParse(field(form, "email"));
  if (!parsed.success) redirect(`/sign-in?error=email&next=${encodeURIComponent(next)}`);
  const result = await sendLink(parsed.data, next);
  if (result.demo) redirect(next);
  if (result.error) redirect(`/sign-in?error=${result.error.status === 429 ? "rate" : "send"}&next=${encodeURIComponent(next)}`);
  redirect(`/sign-in?sent=${encodeURIComponent(parsed.data)}`);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase?.auth.signOut();
  redirect("/");
}

const setupForm = z.object({
  task: z.string().trim().max(120),
  hours: z.coerce.number().min(0).max(168),
  course: z.string().trim().max(80),
});

export async function saveSetup(form: FormData) {
  const parsed = setupForm.safeParse({ task: field(form, "task"), hours: field(form, "hours") || "0", course: field(form, "course") });
  const course = getCourse(parsed.success ? parsed.data.course : "") ?? getCourse("your-first-hour-with-ai")!;
  const supabase = await createClient();
  if (supabase && parsed.success) {
    const { data } = await supabase.auth.getUser();
    if (!data.user) redirect("/sign-in?next=/welcome");
    const { error } = await supabase.from("profiles").update({ focus_task: parsed.data.task, weekly_hours: parsed.data.hours }).eq("id", data.user.id);
    if (error) redirect(`/welcome?error=save&course=${course.slug}`);
    if (!isFree(course)) {
      const owned = await supabase.from("enrollments").select("course_slug").eq("course_slug", course.slug).maybeSingle();
      if (!owned.data) redirect(`/api/checkout?course=${course.slug}`);
    }
  }
  redirect(lessonHref(course.slug, course.lessons[0].slug));
}
