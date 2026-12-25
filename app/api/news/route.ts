import { NextResponse, type NextRequest } from "next/server";
import { news } from "@/lib/content";

/** GET /api/news?category=&limit= — newest first. */
export function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const category = sp.get("category");
  const limit = Math.min(Number(sp.get("limit")) || news.length, 50);

  const items = [...news]
    .filter((n) => !category || n.category === category)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);

  return NextResponse.json({ ok: true, count: items.length, categories: [...new Set(news.map((n) => n.category))], items });
}
