"use client";

import { useState } from "react";
import type { NewsItem } from "@/lib/types";
import { NewsCard } from "./Blocks";

export default function NewsBrowser({ items }: { items: NewsItem[] }) {
  const cats = ["All", ...new Set(items.map((n) => n.category))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? items : items.filter((n) => n.category === cat);
  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter news">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={`chip chip--btn ${cat === c ? "is-active" : ""}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid-3" key={cat}>
        {list.map((n) => (
          <div key={n.slug} className="fade-in">
            <NewsCard item={n} />
          </div>
        ))}
      </div>
    </>
  );
}
