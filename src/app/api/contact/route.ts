// Contact form handler. Uses the same email settings as the old WordPress form:
//   To:        info@maplegreenenergy.com
//   From:      Maple Green Energy <email@maplegreenenergy.com>
//   Subject:   New message from "Maple Green Energy"
//   Message:   all form fields
//   Reply-To:  the visitor's email, so replying answers them directly
//
// Sending: set ONE of these in Vercel > Project > Settings > Environment Variables.
//
// Option 1, the existing mailbox over SMTP (no DNS changes needed):
//   SMTP_HOST   e.g. mail.maplegreenenergy.com (Bluehost)
//   SMTP_PORT   465 (SSL, default) or 587
//   SMTP_USER   email@maplegreenenergy.com
//   SMTP_PASS   that mailbox's password
//
// Option 2, Resend (https://resend.com, needs the domain verified in Resend):
//   RESEND_API_KEY
//
// Optional overrides: CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL

import nodemailer from "nodemailer";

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
const SUBJECT = 'New message from "Maple Green Energy"';
const UNAVAILABLE = "Sorry, your message could not be sent. Please try again or email info@maplegreenenergy.com.";

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

type Mail = { from: string; to: string; replyTo: string; subject: string; text: string; html: string };

async function sendViaSmtp(mail: Mail) {
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transport.sendMail(mail);
}

async function sendViaResend(mail: Mail) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: mail.from,
      to: [mail.to],
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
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

  const useSmtp = !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
  const useResend = !!process.env.RESEND_API_KEY;
  if (!useSmtp && !useResend) {
    console.error("Contact form: no email sending configured (set SMTP_* or RESEND_API_KEY)");
    return Response.json(
      { error: "Our contact form is temporarily unavailable. Please email info@maplegreenenergy.com." },
      { status: 503 },
    );
  }

  // [all-fields], as on the old form
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "-"],
    ["Email", data.email],
    ["Phone", data.phone || "-"],
    ["Subject", data.subject || "-"],
    ["Message", data.message],
  ];
  const mail: Mail = {
    to: process.env.CONTACT_TO_EMAIL || "info@maplegreenenergy.com",
    from: process.env.CONTACT_FROM_EMAIL || "Maple Green Energy <email@maplegreenenergy.com>",
    replyTo: `${data.name.replace(/["<>]/g, "")} <${data.email}>`,
    subject: SUBJECT,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n\n"),
    html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
      .map(
        ([k, v]) =>
          `<tr><td valign="top"><strong>${k}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}</table><p style="font-family:Arial,sans-serif;font-size:12px;color:#666">Sent from the contact form at maplegreenenergy.com</p>`,
  };

  try {
    if (useSmtp) await sendViaSmtp(mail);
    else await sendViaResend(mail);
  } catch (err) {
    console.error("Contact form: send failed", err);
    return Response.json({ error: UNAVAILABLE }, { status: 502 });
  }

  return Response.json({ ok: true });
}
