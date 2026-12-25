"use client";

import { useEffect, useState } from "react";
import type { Position } from "@/lib/types";
import InquiryForm from "./InquiryForm";

type ApiResponse = { items: Position[]; departments: string[]; types: string[] };

/** Live job board backed by GET /api/careers; applications post to /api/inquiries. Styled via `cb-*` classes. */
export default function CareersBoard() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [department, setDepartment] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [applying, setApplying] = useState<Position | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const params = new URLSearchParams();
    if (department) params.set("department", department);
    if (q) params.set("q", q);
    const t = setTimeout(() => {
      fetch(`/api/careers?${params}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((json: ApiResponse) => setData((prev) => ({ ...json, departments: prev?.departments ?? json.departments })))
        .catch(() => undefined);
    }, 180);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [department, q]);

  useEffect(() => {
    document.body.style.overflow = applying ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setApplying(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [applying]);

  return (
    <div className="cb">
      <div className="cb-filters">
        <input
          className="cb-search"
          placeholder="Search roles, teams or locations"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search positions"
        />
        <div className="cb-chips" role="tablist" aria-label="Department">
          {["", ...(data?.departments ?? [])].map((d) => (
            <button
              key={d || "all"}
              role="tab"
              aria-selected={department === d}
              className={`cb-chip ${department === d ? "is-active" : ""}`}
              onClick={() => setDepartment(d)}
            >
              {d || "All teams"}
            </button>
          ))}
        </div>
      </div>

      <p className="cb-count">{data ? `${data.items.length} open position${data.items.length === 1 ? "" : "s"}` : "Loading positions…"}</p>

      <ul className="cb-list">
        {data?.items.map((p) => (
          <li key={p.id} className={`cb-item ${open === p.id ? "is-open" : ""}`}>
            <button className="cb-head" onClick={() => setOpen(open === p.id ? null : p.id)} aria-expanded={open === p.id}>
              <span className="cb-title">{p.title}</span>
              <span className="cb-meta">
                <span>{p.department}</span>
                <span>{p.location}</span>
                <span>{p.type}</span>
              </span>
              <span className="cb-toggle" aria-hidden="true" />
            </button>
            {open === p.id && (
              <div className="cb-body">
                <p>{p.summary}</p>
                <ul>
                  {p.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <div className="cb-foot">
                  <span>Experience: {p.experience}</span>
                  <button className="cb-apply" onClick={() => setApplying(p)}>
                    Apply now
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
        {data && data.items.length === 0 && <li className="cb-empty">No positions match your search right now.</li>}
      </ul>

      {applying && (
        <div className="cb-modal" role="dialog" aria-modal="true" aria-label={`Apply for ${applying.title}`} onClick={() => setApplying(null)}>
          <div className="cb-panel" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
            <button className="cb-close" onClick={() => setApplying(null)} aria-label="Close">
              ×
            </button>
            <p className="cb-eyebrow">Apply for</p>
            <h3>{applying.title}</h3>
            <p className="cb-sub">
              {applying.department} · {applying.location} · {applying.type}
            </p>
            <InquiryForm
              type="application"
              positionId={applying.id}
              fields={["phone", "message"]}
              messageLabel="Cover note / LinkedIn or portfolio link"
              submitLabel="Submit application"
            />
          </div>
        </div>
      )}
    </div>
  );
}
