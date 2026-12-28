"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SlideVideos from "@/components/SlideVideos";

const slides = [
  {
    video: "megacity",
    label: "Arhan Group",
    title: "Connecting technology. Enriching lives.",
    text: "Rooted in Japanese engineering excellence, we connect advanced technologies, global expertise and business opportunities to shape a better tomorrow.",
    href: "/about",
    cta: "Discover Arhan",
  },
  {
    video: "cnc-milling-alu",
    label: "Products & Solutions",
    title: "Japanese precision for Indian industry.",
    text: "Machine tools, mechatronics, material handling and semiconductor solutions that raise productivity and global competitiveness.",
    href: "/products",
    cta: "Explore solutions",
  },
  {
    video: "water-tanks",
    label: "Innovation",
    title: "Original innovation for a better tomorrow.",
    text: "Water, functional coating and photocatalyst technologies that enhance quality of life and protect the environment.",
    href: "/innovation",
    cta: "See our innovations",
  },
  {
    video: "green-plant-aerial",
    label: "Sustainability",
    title: "Progress that protects the planet.",
    text: "Industries that produce more with less — less energy, less waste, less water.",
    href: "/sustainability",
    cta: "Our environmental vision",
  },
];

const DURATION = 7500;

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [idx, paused]);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Highlights">
      <div className="hero-media">
        <SlideVideos names={slides.map((s) => s.video)} active={idx} />
      </div>
      <div className="hero-shade" />

      <div className="container hero-body">
        <div className="hero-stage">
          {slides.map((s, i) => (
            <div key={s.video} className={`hero-copy ${i === idx ? "is-active" : ""}`} aria-hidden={i !== idx}>
              <p className="eyebrow eyebrow--light">{s.label}</p>
              <h1 className="t-display">
                {s.title.split(" ").map((w, j) => (
                  <span key={j}>
                    <span className="hw">
                      <span style={{ transitionDelay: `${0.25 + j * 0.06}s` }}>{w}</span>
                    </span>{" "}
                  </span>
                ))}
              </h1>
              <p className="hero-text t-lead">{s.text}</p>
              <div className="hero-actions">
                <Link href={s.href} className="btn btn--light" tabIndex={i === idx ? 0 : -1}>
                  {s.cta}
                  <span className="btn-arrow" aria-hidden>
                    →
                  </span>
                </Link>
                <Link href="/contact" className="btn btn--ghost-light" tabIndex={i === idx ? 0 : -1}>
                  Contact us
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-nav">
          {slides.map((s, i) => (
            <button key={s.video} className={`hero-tab ${i === idx ? "is-active" : ""}`} onClick={() => setIdx(i)} aria-label={`Show slide ${i + 1}: ${s.label}`}>
              <span className="hero-tab-bar">
                <span style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }} />
              </span>
              <span className="hero-tab-no">0{i + 1}</span>
              <span className="hero-tab-label">{s.label}</span>
            </button>
          ))}
          <button className="hero-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
            {paused ? (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
                <path d="M4 2l10 6-10 6z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
                <path d="M3 2h3v12H3zM10 2h3v12h-3z" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
