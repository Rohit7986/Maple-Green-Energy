"use client";

import { useState, type FormEvent } from "react";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

const fields = [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
  { name: "company", label: "Company", type: "text", required: false, autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", required: false, autoComplete: "tel" },
] as const;

const inputClass =
  "mt-2 block w-full rounded-md border border-mist bg-mist px-4 py-3 text-navy placeholder:text-slate/50 transition-colors focus:border-teal focus:bg-white focus:outline-none aria-[invalid=true]:border-red-400";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus({ state: "error", message: json.error || "Please check the highlighted fields." });
    } catch {
      setStatus({ state: "error", message: "Network error. Please try again or email info@maplegreenenergy.com." });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="rounded-xl bg-mist p-8 text-center">
        <p className="font-heading text-2xl font-bold text-navy">Thank you!</p>
        <p className="mt-3">Your message has been sent. Our team will get back to you soon.</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-6 font-semibold text-teal hover:text-navy"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="text-sm font-semibold text-navy">
            {f.label}
            {f.required ? <span className="text-teal"> *</span> : <span className="font-normal text-slate"> (optional)</span>}
          </label>
          <input
            id={f.name}
            name={f.name}
            type={f.type}
            required={f.required}
            autoComplete={f.autoComplete}
            aria-invalid={!!errors[f.name]}
            aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
            className={inputClass}
          />
          {errors[f.name] && (
            <p id={`${f.name}-error`} className="mt-1 text-sm text-red-600">
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor="subject" className="text-sm font-semibold text-navy">
          Subject <span className="font-normal text-slate">(optional)</span>
        </label>
        <input id="subject" name="subject" type="text" className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-semibold text-navy">
          Message<span className="text-teal"> *</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>
      {/* Honeypot: hidden from people, filled in by spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="bg-brand-gradient inline-flex items-center justify-center rounded-md px-8 py-3.5 font-semibold text-white shadow-[0_8px_20px_-8px_rgba(0,189,156,0.7)] transition-all hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? "Sending..." : "Send Message"}
        </button>
        {status.state === "error" && (
          <p role="alert" className="text-sm text-red-600">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
