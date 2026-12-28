"use client";

import { useId, useRef, useState, type FormEvent } from "react";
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

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mirrors the server rules in lib/validate.ts so users get instant, field-level feedback. */
function validate(data: Record<string, string>, type: InquiryType) {
  const e: Record<string, string> = {};
  if (!EMAIL.test((data.email || "").trim())) e.email = "Please enter a valid email address.";
  if (type !== "newsletter") {
    if ((data.name || "").trim().length < 2) e.name = "Please enter your name.";
    if (type !== "application" && (data.message || "").trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  }
  return e;
}

/**
 * One form component for every inquiry type. Posts to /api/inquiries.
 * Each site styles the `af-*` classes; layout-stable states live in foundation.css.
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
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const fid = (n: string) => `${uid}-${n}`;

  const focusFirst = (errs: Record<string, string>) => {
    const first = ["name", "email", "message", "positionId"].find((k) => errs[k]);
    const el = first ? formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`) : null;
    if (el) {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      window.setTimeout(() => el.focus({ preventScroll: true }), 350);
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const local = validate(data, type);
    if (Object.keys(local).length) {
      setErrors(local);
      setStatus({ state: "error", message: inline ? undefined : "Please check the highlighted fields." });
      focusFirst(local);
      return;
    }
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type, positionId }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors) {
          setErrors(json.errors);
          focusFirst(json.errors);
        }
        setStatus({ state: "error", message: json.error ?? (json.errors ? "Please check the highlighted fields." : "Something went wrong — please try again.") });
        return;
      }
      form.reset();
      setStatus({ state: "done", reference: json.reference });
      onDone?.(json.reference);
    } catch {
      setStatus({ state: "error", message: "Network error — please check your connection and try again." });
    }
  }

  const clear = (name: string) => {
    if (!errors[name]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  if (status.state === "done") {
    return (
      <div className={`af-success ${inline ? "af-success--inline" : ""}`} role="status" aria-live="polite">
        <strong>{type === "newsletter" ? "You're subscribed — thank you." : "Thank you — we've received your message."}</strong>
        {type !== "newsletter" && (
          <span>
            Your reference is <code>{status.reference}</code>. Our team will get back to you shortly.
          </span>
        )}
        <button type="button" className="af-again" onClick={() => setStatus({ state: "idle" })}>
          {type === "newsletter" ? "Subscribe another email" : "Send another message"}
        </button>
      </div>
    );
  }

  const has = (f: Field) => fields.includes(f);
  const fieldProps = (name: string) => ({
    id: fid(name),
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? fid(name + "-err") : undefined,
    onInput: () => clear(name),
  });
  const err = (name: string) =>
    errors[name] ? (
      <span className="af-error" id={fid(name + "-err")} role="alert">
        {errors[name]}
      </span>
    ) : null;
  const cls = (name: string) => `af-field ${errors[name] ? "af-field--err" : ""}`;

  if (inline) {
    return (
      <form ref={formRef} className="af-form af-inline" onSubmit={onSubmit} noValidate>
        <input className="af-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="af-inline-row">
          <label className={cls("email")} htmlFor={fid("email")}>
            <span className="af-label sr-only">Email address</span>
            <input className="af-input" type="email" inputMode="email" autoComplete="email" placeholder="Your email address" required {...fieldProps("email")} />
          </label>
          <button className="af-submit" disabled={status.state === "sending"}>
            {status.state === "sending" ? "Sending…" : submitLabel}
          </button>
        </div>
        <p className="af-inline-msg" role="alert" aria-live="polite">
          {errors.email || (status.state === "error" ? status.message : "")}
        </p>
      </form>
    );
  }

  return (
    <form ref={formRef} className="af-form" onSubmit={onSubmit} noValidate>
      <input className="af-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="af-grid">
        <div className={cls("name")}>
          <label className="af-label" htmlFor={fid("name")}>
            Full name *
          </label>
          <input className="af-input" autoComplete="name" required {...fieldProps("name")} />
          {err("name")}
        </div>
        <div className={cls("email")}>
          <label className="af-label" htmlFor={fid("email")}>
            Email *
          </label>
          <input className="af-input" type="email" inputMode="email" autoComplete="email" required {...fieldProps("email")} />
          {err("email")}
        </div>
        {has("phone") && (
          <div className="af-field">
            <label className="af-label" htmlFor={fid("phone")}>
              Phone
            </label>
            <input className="af-input" type="tel" inputMode="tel" autoComplete="tel" {...fieldProps("phone")} />
          </div>
        )}
        {has("company") && (
          <div className="af-field">
            <label className="af-label" htmlFor={fid("company")}>
              Company / Organisation
            </label>
            <input className="af-input" autoComplete="organization" {...fieldProps("company")} />
          </div>
        )}
        {has("country") && (
          <div className="af-field">
            <label className="af-label" htmlFor={fid("country")}>
              Country
            </label>
            <input className="af-input" autoComplete="country-name" {...fieldProps("country")} />
          </div>
        )}
        {has("interest") && interestOptions && (
          <div className="af-field">
            <label className="af-label" htmlFor={fid("interest")}>
              {interestLabel}
            </label>
            <select className="af-input" defaultValue="" {...fieldProps("interest")}>
              <option value="" disabled>
                Select…
              </option>
              {interestOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        )}
        {has("message") && (
          <div className={`${cls("message")} af-wide`}>
            <label className="af-label" htmlFor={fid("message")}>
              {messageLabel}
              {type !== "application" && " *"}
            </label>
            <textarea className="af-input" rows={5} required={type !== "application"} {...fieldProps("message")} />
            {err("message")}
          </div>
        )}
      </div>
      {errors.positionId && <p className="af-status">{errors.positionId}</p>}
      <div className="af-actions">
        <button className="af-submit" disabled={status.state === "sending"} aria-busy={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : submitLabel}
        </button>
        {status.state === "error" && status.message ? (
          <p className="af-status" role="alert">
            {status.message}
          </p>
        ) : (
          <span className="af-note">We respect your privacy. Your details are used only to respond to you.</span>
        )}
      </div>
    </form>
  );
}
