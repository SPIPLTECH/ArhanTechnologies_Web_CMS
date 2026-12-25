import { NextResponse, type NextRequest } from "next/server";
import { listInquiries, saveInquiry } from "@/lib/store";
import { rateLimited, validateInquiry } from "@/lib/validate";

export const runtime = "nodejs";

/** POST /api/inquiries — contact, partner, association, associate, job application and newsletter forms. */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateInquiry(body);
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });

  // Honeypot filled: pretend success, store nothing.
  if (result.spam) return NextResponse.json({ ok: true, reference: "ARH-OK" }, { status: 201 });

  const saved = await saveInquiry(result.data, req.headers.get("referer") ?? "direct");
  return NextResponse.json({ ok: true, id: saved.id, reference: saved.reference }, { status: 201 });
}

/** GET /api/inquiries — admin inbox. Requires `Authorization: Bearer <ADMIN_TOKEN>`. */
export async function GET(req: NextRequest) {
  const token = process.env.ADMIN_TOKEN || "arhan-demo";
  const auth = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (auth !== token) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const type = req.nextUrl.searchParams.get("type");
  const all = await listInquiries();
  const items = type ? all.filter((i) => i.type === type) : all;
  return NextResponse.json({ ok: true, count: items.length, items });
}
