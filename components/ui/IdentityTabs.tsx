"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { identity, mission, vision } from "@/lib/content";

const tabs = [
  { key: "identity", label: "Our Identity", data: identity, img: "/media/img/green-campus.webp" },
  { key: "mission", label: "Our Mission", data: mission, img: "/media/img/robot-cell.webp" },
  { key: "vision", label: "Our Vision", data: vision, img: "/media/img/bullet-train.webp" },
];

export default function IdentityTabs() {
  const [active, setActive] = useState(0);
  const t = tabs[active];
  return (
    <Reveal variant="scale" className="itabs">
      <div className="itabs-media">
        {tabs.map((x, i) => (
          <img key={x.key} src={x.img} alt="" className={i === active ? "is-active" : ""} />
        ))}
      </div>
      <div className="itabs-panel">
        <div className="itabs-list" role="tablist" aria-label="Identity, mission and vision">
          {tabs.map((x, i) => (
            <button key={x.key} role="tab" aria-selected={i === active} className={i === active ? "is-active" : ""} onClick={() => setActive(i)}>
              {x.label}
            </button>
          ))}
        </div>
        <div key={t.key} className="itabs-body" role="tabpanel">
          <h3 className="t-h2">{t.data.title}</h3>
          {t.data.paragraphs.slice(0, 2).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
