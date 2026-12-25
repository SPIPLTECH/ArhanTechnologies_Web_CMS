import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ ok: true, service: "arhan-web", time: new Date().toISOString() });
}
