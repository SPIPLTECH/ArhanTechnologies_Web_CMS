"use client";

import { useState, type FormEvent } from "react";
import type { InquiryType } from "@/lib/types";

type Field = "phone" | "company" | "country" | "interest" | "message";

type Props = {
  type: InquiryType;
  fields?: Field[];
  interestOptions?: string[];
  interestLabel?: string;
  messageLabel?: string;
  submitLabel?: string;
  positionId?: string;
  inline?: boolean;
  onDone?: (reference: string) => void;
};

type Status = { state: "idle" | "sending" | "done" | "error"; message?: string; reference?: string };

/**
 * One form component for every inquiry type. Posts to /api/inquiries.
 * Each site styles the `af-*` classes in its own globals.css.
 */
export default function InquiryForm({
  type,
  fields = ["company", "message"],
  interestOptions,
  interestLabel = "Area of interest",
  messageLabel = "Message",
  submitLabel = "Send",
  positionId,
  inline = false,
  onDone,
}: Props) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = { ...Object.fromEntries(new FormData(form).entries()), type, positionId };
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setStatus({ state: "error", message: json.error ?? "Please check the highlighted fields." });
        return;
      }
      form.reset();
      setStatus({ state: "done", reference: json.reference });
      onDone?.(json.reference);
    } catch {
      setStatus({ state: "error", message: "Network error — please try again." });
    }
  }

  if (status.state === "done") {
    return (
      <div className="af-success" role="status">
        <strong>{type === "newsletter" ? "You're subscribed." : "Thank you — we've received your message."}</strong>
        {type !== "newsletter" && (
          <span>
            Reference <code>{status.reference}</code>. Our team will get back to you shortly.
          </span>
        )}
        <button type="button" className="af-again" onClick={() => setStatus({ state: "idle" })}>
          {type === "newsletter" ? "Subscribe another email" : "Send another"}
        </button>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <span className="af-error">{errors[k]}</span>;
  const has = (f: Field) => fields.includes(f);

  if (inline) {
    return (
      <form className="af-form af-inline" onSubmit={onSubmit} noValidate>
        <input className="af-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label className="af-field">
          <span className="af-label sr-only">Email address</span>
          <input className="af-input" name="email" type="email" placeholder="Your email address" required />
          {err("email")}
        </label>
        <button className="af-submit" disabled={status.state === "sending"}>
          {status.state === "sending" ? "…" : submitLabel}
        </button>
        {status.state === "error" && !errors.email && <p className="af-status">{status.message}</p>}
      </form>
    );
  }

  return (
    <form className="af-form" onSubmit={onSubmit} noValidate>
      <input className="af-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="af-grid">
        <label className="af-field">
          <span className="af-label">Full name *</span>
          <input className="af-input" name="name" autoComplete="name" required />
          {err("name")}
        </label>
        <label className="af-field">
          <span className="af-label">Email *</span>
          <input className="af-input" name="email" type="email" autoComplete="email" required />
          {err("email")}
        </label>
        {has("phone") && (
          <label className="af-field">
            <span className="af-label">Phone</span>
            <input className="af-input" name="phone" type="tel" autoComplete="tel" />
          </label>
        )}
        {has("company") && (
          <label className="af-field">
            <span className="af-label">Company / Organisation</span>
            <input className="af-input" name="company" autoComplete="organization" />
          </label>
        )}
        {has("country") && (
          <label className="af-field">
            <span className="af-label">Country</span>
            <input className="af-input" name="country" autoComplete="country-name" />
          </label>
        )}
        {has("interest") && interestOptions && (
          <label className="af-field">
            <span className="af-label">{interestLabel}</span>
            <select className="af-input" name="interest" defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {interestOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
        {has("message") && (
          <label className="af-field af-wide">
            <span className="af-label">
              {messageLabel}
              {type !== "application" && " *"}
            </span>
            <textarea className="af-input" name="message" rows={5} required={type !== "application"} />
            {err("message")}
          </label>
        )}
      </div>
      {errors.positionId && <p className="af-status">{errors.positionId}</p>}
      {status.state === "error" && <p className="af-status">{status.message}</p>}
      <div className="af-actions">
        <button className="af-submit" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : submitLabel}
        </button>
        <span className="af-note">We respect your privacy. Your details are used only to respond to you.</span>
      </div>
    </form>
  );
}
