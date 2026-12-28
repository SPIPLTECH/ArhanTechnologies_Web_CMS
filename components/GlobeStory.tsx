"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { company, img } from "@/lib/content";

const steps = [
  {
    key: "Products & Solutions",
    title: "Precision for every production line.",
    text: "Machine tools, mechatronics, material handling and semiconductor solutions — engineered with Japanese partners for Indian industry.",
    href: "/products",
    image: img("robot-tending-cell"),
  },
  {
    key: "Innovation",
    title: "Original technologies for a better world.",
    text: "Water, oxidation-control, coating and photocatalyst technologies that improve quality of life and protect the environment.",
    href: "/innovation",
    image: img("uv-reactor"),
  },
  {
    key: "Sustainability",
    title: "Progress that protects the planet.",
    text: "Cleaner manufacturing, efficient energy use and responsible water management — because lasting progress must be sustainable progress.",
    href: "/sustainability",
    image: img("green-factory"),
  },
  {
    key: "Collaborate",
    title: "Partnerships that cross borders.",
    text: "Partners, entrepreneurs and associations connecting Japanese expertise with India’s scale and the world’s opportunity.",
    href: "/collaborate",
    image: img("bullet-train"),
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll chapter: the Earth rises into view, then glides to the left while
 * the business areas step through on the right.
 */
export default function GlobeStory({ title = "One planet. One partner for progress." }: { title?: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    let raf = 0;
    let lastY = -1;
    let lastW = -1;
    const tick = () => {
      const y = window.scrollY;
      const w = window.innerWidth;
      if (y !== lastY || w !== lastW) {
        lastY = y;
        lastW = w;
        const r = el.getBoundingClientRect();
        if (r.bottom > -200 && r.top < window.innerHeight + 200) {
          const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
          const enter = clamp(1 - r.top / window.innerHeight); // globe rises while the section scrolls in
          const a = clamp(enter * 0.75 + p / 0.12 * 0.25);
          const s = clamp((p - 0.16) / 0.18);
          st.style.setProperty("--a", a.toFixed(4));
          st.style.setProperty("--s", s.toFixed(4));
          st.style.setProperty("--io", (a * (1 - clamp(s * 2.2))).toFixed(4));
          st.style.setProperty("--ps", clamp((s - 0.45) / 0.55).toFixed(4));
          st.classList.toggle("is-split", s > 0.5);
          st.style.setProperty("--rot", (p * 14 - 7).toFixed(3) + "deg");
          setStep(Math.min(steps.length - 1, Math.max(0, Math.floor((p - 0.36) / 0.16))));
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="globe" ref={root} aria-label="Our business areas">
      <div className="globe-stage" ref={stage}>
        <div className="globe-stars" aria-hidden="true" />
        <div className="globe-orb" aria-hidden="true">
          <span className="globe-glow" />
          <img className="globe-img" src={img("earth-sphere")} alt="" loading="lazy" decoding="async" />
          <span className="globe-shade" />
        </div>

        <div className="globe-intro">
          <p className="globe-eyebrow">
            <span /> {company.group}
          </p>
          <h2 className="globe-title">{title}</h2>
        </div>

        <div className="globe-panel">
          <div className="globe-count" aria-hidden="true">
            <b>{String(step + 1).padStart(2, "0")}</b> / {String(steps.length).padStart(2, "0")}
          </div>
          <div className="globe-steps">
            {steps.map((s, i) => (
              <article key={s.key} className={`globe-step ${i === step ? "is-active" : ""}`} aria-hidden={i !== step}>
                <span className="globe-media">
                  <img src={s.image} alt="" loading="lazy" decoding="async" />
                </span>
                <p className="globe-key">{s.key}</p>
                <h3 className="globe-step-title">{s.title}</h3>
                <p className="globe-text">{s.text}</p>
                <Link href={s.href} className="globe-link" tabIndex={i === step ? 0 : -1}>
                  Explore <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="globe-dots" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.key} className={i === step ? "is-on" : i < step ? "is-past" : ""} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
