/**
 * Product email templates. Each returns a subject, plain text and simple HTML.
 * Nothing here sends email; BP-06, BP-07 and BP-12 pass these to Resend.
 */
export type Email = { subject: string; text: string; html: string };

const FOOT = "AI Banking Institute. Educational content. Not legal or compliance advice.";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function build(subject: string, paragraphs: string[], link?: { label: string; url: string }): Email {
  const text = [...paragraphs, link ? `${link.label}: ${link.url}` : "", FOOT].filter(Boolean).join("\n\n");
  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#191b17;max-width:560px">',
    ...paragraphs.map((p) => `<p>${esc(p)}</p>`),
    link ? `<p><a href="${esc(link.url)}" style="display:inline-block;background:#0b5d4e;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">${esc(link.label)}</a></p>` : "",
    `<p style="font-size:13px;color:#5f6058">${esc(FOOT)}</p>`,
    "</div>",
  ].join("");
  return { subject, text, html };
}

export const signInEmail = (url: string) =>
  build("Your sign-in link", ["Use the button below to sign in. The link works once and expires in one hour.", "If you did not ask for this, you can ignore this email."], { label: "Sign in", url });

export const playbooksEmail = (links: { title: string; url: string }[]) =>
  build(
    "Your three AI playbooks",
    [
      "Here are the playbooks you asked for.",
      ...links.map((l) => `${l.title}: ${l.url}`),
      "Each one is complete on its own. If you want to practice with an AI coach, the first four lessons are free.",
    ],
  );

export const receiptEmail = (r: { course: string; amount: string; date: string; orderId: string; startUrl: string }) =>
  build(
    `Receipt for ${r.course}`,
    [`Thank you. Your payment of ${r.amount} on ${r.date} was received.`, `Course: ${r.course}`, `Order: ${r.orderId}`, "Keep this email for expense claims. The course is yours to keep."],
    { label: "Start lesson 1", url: r.startUrl },
  );

export const certificateEmail = (c: { course: string; url: string }) =>
  build(`Your certificate for ${c.course}`, [`You completed ${c.course}. Your certificate is ready to download and share.`], { label: "View certificate", url: c.url });
