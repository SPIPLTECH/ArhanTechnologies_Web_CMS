import { INQUIRY_TYPES, type InquiryInput, type InquiryType } from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : undefined) || undefined;

export type ValidationResult =
  | { ok: true; data: Omit<InquiryInput, "website">; spam: boolean }
  | { ok: false; errors: Record<string, string> };

export function validateInquiry(raw: unknown): ValidationResult {
  const body = (raw ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const type = body.type as InquiryType;
  if (!INQUIRY_TYPES.includes(type)) errors.type = "Unknown form type.";

  const email = clean(body.email, 160);
  if (!email || !EMAIL.test(email)) errors.email = "Please enter a valid email address.";

  const name = clean(body.name, 120);
  const message = clean(body.message, 4000);

  if (type !== "newsletter") {
    if (!name || name.length < 2) errors.name = "Please enter your name.";
    if (type !== "application" && (!message || message.length < 10))
      errors.message = "Please tell us a little more (at least 10 characters).";
  }
  if (type === "application" && !clean(body.positionId, 60)) errors.positionId = "Please choose a position.";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    spam: Boolean(clean(body.website)),
    data: {
      type,
      email: email!,
      name,
      message,
      phone: clean(body.phone, 40),
      company: clean(body.company, 160),
      country: clean(body.country, 80),
      interest: clean(body.interest, 120),
      positionId: clean(body.positionId, 60),
    },
  };
}

/* Simple in-memory rate limiter: N requests per window per key. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}
