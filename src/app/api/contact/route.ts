// Contact form handler. Sends submissions by email through Resend (https://resend.com).
//
// Environment variables (set in Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY      required  API key from the Resend dashboard
//   CONTACT_TO_EMAIL    optional  where submissions go (default: info@maplegreenenergy.com)
//   CONTACT_FROM_EMAIL  optional  verified sender (default: "Maple Green Energy Website <website@maplegreenenergy.com>")

type Payload = {
  name?: unknown;
  company?: unknown;
  phone?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot: real visitors leave this empty
};

const LIMITS = { name: 120, company: 160, phone: 40, email: 200, subject: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill in the hidden field: pretend success and drop it.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const data = {
    name: clean(body.name, LIMITS.name),
    company: clean(body.company, LIMITS.company),
    phone: clean(body.phone, LIMITS.phone),
    email: clean(body.email, LIMITS.email),
    subject: clean(body.subject, LIMITS.subject),
    message: clean(body.message, LIMITS.message),
  };

  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.message.length < 10) errors.message = "Please enter a message (at least 10 characters).";
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return Response.json(
      { error: "Our contact form is temporarily unavailable. Please email info@maplegreenenergy.com." },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || "info@maplegreenenergy.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Maple Green Energy Website <website@maplegreenenergy.com>";
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "-"],
    ["Phone", data.phone || "-"],
    ["Email", data.email],
    ["Subject", data.subject || "-"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`;
  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Website enquiry: ${data.subject || data.name}`,
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Contact form: Resend error", res.status, await res.text());
      throw new Error("send failed");
    }
  } catch {
    return Response.json(
      { error: "Sorry, your message could not be sent. Please try again or email info@maplegreenenergy.com." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
