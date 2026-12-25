import { NextResponse, type NextRequest } from "next/server";
import { positions } from "@/lib/content";

/** GET /api/careers?department=&type=&q= — filterable list of open positions. */
export function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const department = sp.get("department");
  const type = sp.get("type");
  const q = sp.get("q")?.toLowerCase().trim();

  const items = positions.filter(
    (p) =>
      (!department || p.department === department) &&
      (!type || p.type === type) &&
      (!q || `${p.title} ${p.summary} ${p.department} ${p.location}`.toLowerCase().includes(q)),
  );

  return NextResponse.json({
    ok: true,
    count: items.length,
    departments: [...new Set(positions.map((p) => p.department))],
    types: [...new Set(positions.map((p) => p.type))],
    items,
  });
}
