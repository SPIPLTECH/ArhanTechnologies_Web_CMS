"use client";

import { useState } from "react";
import type { Inquiry } from "@/lib/types";

const s = {
  wrap: { maxWidth: 1100, margin: "0 auto", padding: "140px 24px 80px", fontFamily: "system-ui, sans-serif", color: "#1a1a1a" },
  card: { background: "#fff", border: "1px solid #e4e4e4", borderRadius: 10, padding: 18, marginBottom: 12 },
  input: { padding: "10px 12px", border: "1px solid #ccc", borderRadius: 6, fontSize: 14, minWidth: 240 },
  btn: { padding: "10px 18px", border: 0, borderRadius: 6, background: "#E31E24", color: "#fff", fontWeight: 600, cursor: "pointer" },
  tag: { display: "inline-block", padding: "2px 8px", borderRadius: 99, background: "#FFF1E6", color: "#C2410C", fontSize: 12, fontWeight: 600 },
} as const;

/** Bare-bones inbox for form submissions, backed by GET /api/inquiries. */
export default function AdminInbox() {
  const [token, setToken] = useState("");
  const [items, setItems] = useState<Inquiry[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");

  async function load() {
    setError("");
    const res = await fetch(`/api/inquiries${filter ? `?type=${filter}` : ""}`, { headers: { Authorization: `Bearer ${token}` } });
    const json = await res.json();
    if (!res.ok) {
      setItems(null);
      setError(json.error ?? "Failed to load");
      return;
    }
    setItems(json.items);
  }

  return (
    <div style={{ background: "#f6f6f4", minHeight: "100vh" }}>
      <div style={s.wrap}>
        <h1 style={{ fontSize: 32, margin: "0 0 6px" }}>Inquiry Inbox</h1>
        <p style={{ color: "#666", marginTop: 0 }}>
          Submissions from every form on the site. Demo token: <code>arhan-demo</code> (set <code>ADMIN_TOKEN</code> in production).
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "20px 0 28px" }}>
          <input style={s.input} type="password" placeholder="Admin token" value={token} onChange={(e) => setToken(e.target.value)} />
          <select style={s.input} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All types</option>
            {["contact", "partner", "entrepreneur", "jba", "associate", "application", "newsletter"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <button style={s.btn} onClick={load}>
            Load submissions
          </button>
        </div>
        {error && <p style={{ color: "#b91c1c" }}>{error}</p>}
        {items && <p style={{ color: "#666" }}>{items.length} submission(s)</p>}
        {items?.map((i) => (
          <div key={i.id} style={s.card}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <span style={s.tag}>{i.type}</span> <strong style={{ marginLeft: 6 }}>{i.name ?? i.email}</strong>{" "}
                <span style={{ color: "#888" }}>&lt;{i.email}&gt;</span>
              </div>
              <span style={{ color: "#888", fontSize: 13 }}>
                {i.reference} · {new Date(i.createdAt).toLocaleString()}
              </span>
            </div>
            {(i.company || i.phone || i.country || i.interest || i.positionId) && (
              <p style={{ color: "#555", fontSize: 14, margin: "8px 0 0" }}>
                {[i.company, i.phone, i.country, i.interest, i.positionId && `Position: ${i.positionId}`].filter(Boolean).join(" · ")}
              </p>
            )}
            {i.message && <p style={{ whiteSpace: "pre-wrap", margin: "10px 0 0" }}>{i.message}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
