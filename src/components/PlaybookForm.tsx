"use client";

import { useId, useState } from "react";
import { Button } from "./ui";

type State = { step: "idle" } | { step: "sending" } | { step: "error"; message: string } | { step: "done"; emailed: boolean };

/** One email field. Sends all the playbooks, or offers them for download when email is not connected. */
export function PlaybookForm({ files }: { files: { slug: string; title: string }[] }) {
  const id = useId();
  const [state, setState] = useState<State>({ step: "idle" });
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  async function submit() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setState({ step: "error", message: "Enter a valid email address." });
    setState({ step: "sending" });
    try {
      const response = await fetch("/api/playbooks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, company }) });
      const body = (await response.json()) as { ok: boolean; emailed?: boolean; error?: string };
      if (!response.ok || !body.ok) return setState({ step: "error", message: body.error ?? "Something went wrong. Try again." });
      setState({ step: "done", emailed: Boolean(body.emailed) });
    } catch {
      setState({ step: "error", message: "We could not reach the server. Check your connection and try again." });
    }
  }

  if (state.step === "done") {
    return (
      <div role="status" className="flex flex-col items-center gap-2 rounded-[20px] bg-acc-tint px-6 py-4 text-sm text-acc-deep">
        <span className="font-semibold">{state.emailed ? `Sent to ${email.trim()}. Check your inbox.` : `Email is not connected in this demo, so nothing was sent to ${email.trim()}. Download the files here:`}</span>
        <span className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {files.map((f) => <a key={f.slug} href={`/downloads/playbooks/${f.slug}.pdf`} download className="font-semibold text-acc-deep underline">{f.title}</a>)}
        </span>
      </div>
    );
  }
  const error = state.step === "error" ? state.message : null;
  return (
    <form noValidate className="flex flex-wrap items-end justify-center gap-2.5" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
      <div className="flex min-w-0 max-w-[360px] flex-[1_1_260px] flex-col gap-1.5 text-left">
        <label htmlFor={`${id}-email`} className="text-[13px] font-medium">Work email</label>
        <input id={`${id}-email`} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={`${id}-help`} className="h-12 rounded-full border border-soft bg-white px-5 text-[15px]" />
      </div>
      {/* Hidden from people; automated form-fillers complete it and are ignored. */}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Company<input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} /></label></div>
      <Button type="submit" variant="dark" disabled={state.step === "sending"}>{state.step === "sending" ? "Sending" : "Send me all three"}</Button>
      <span id={`${id}-help`} role={error ? "alert" : undefined} className={`basis-full text-[13px] ${error ? "font-semibold text-rust-deep" : "text-mute"}`}>
        {error ?? "One email with the files. No account needed."}
      </span>
    </form>
  );
}
