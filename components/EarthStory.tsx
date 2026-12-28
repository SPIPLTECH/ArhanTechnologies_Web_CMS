"use client";

import { useEffect, useRef, useState } from "react";
import { globalReach, img, poster, vid } from "@/lib/content";

const steps = [
  { key: "Japan", title: "Where technology begins.", text: globalReach.points[0].text },
  { key: "India", title: "Where industry scales.", text: globalReach.points[1].text },
  { key: "World", title: "Where partnerships grow.", text: globalReach.points[2].text },
];

// Tiles that "pop" around the globe as the story advances (threshold = scroll progress).
const tiles = [
  { src: img("cnc-milling"), label: "Machine tools", at: 0.08, pos: "t1" },
  { src: img("robot-cell"), label: "Robotics", at: 0.16, pos: "t2" },
  { src: img("cleanroom"), label: "Semiconductor", at: 0.4, pos: "t3" },
  { src: img("conveyor-system"), label: "Material flow", at: 0.48, pos: "t4" },
  { src: img("water-ro"), label: "Water", at: 0.7, pos: "t5" },
  { src: img("green-campus"), label: "Sustainability", at: 0.78, pos: "t6" },
];

/**
 * Pinned "globe" chapter: the Earth film advances with scroll (desktop) or
 * plays once in view (touch), three captions step through Japan → India →
 * World, and business tiles pop in around the planet.
 */
export default function EarthStory({ title = "From Japan, through India, to the world." }: { title?: string }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const scrub = !reduce && !touch;
    let raf = 0;
    let target = 0;
    let lastY = -1;
    let loaded = false;

    // Load the film only when the chapter approaches the viewport.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !loaded) {
          loaded = true;
          v.src = scrub ? vid("earth-scrub") : vid("earth");
          v.load();
        }
        if (!scrub && loaded) {
          if (e.isIntersecting) v.play().catch(() => undefined);
          else v.pause();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);

    const tick = () => {
      const y = window.scrollY;
      if (y !== lastY) {
        lastY = y;
        const r = el.getBoundingClientRect();
        const travel = r.height - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, travel)));
        setStep(p < 0.34 ? 0 : p < 0.67 ? 1 : 2);
        setShown(tiles.filter((t) => p >= t.at).length);
        if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`;
        if (scrub && v.duration) target = p * (v.duration - 0.05);
      }
      // ease the playhead toward the scroll target for silky scrubbing
      if (scrub && v.duration && v.readyState >= 2 && !v.seeking) {
        const d = target - v.currentTime;
        if (Math.abs(d) > 0.03) v.currentTime = v.currentTime + d * 0.25;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section className="earth" ref={root} aria-label="Japan, India and the world">
      <div className="earth-stage">
        <video ref={video} className="earth-video" poster={poster("earth")} muted playsInline preload="none" aria-hidden="true" />
        <div className="earth-shade" />

        <div className="earth-tiles" aria-hidden="true">
          {tiles.map((t, i) => (
            <figure key={t.label} className={`earth-tile ${t.pos} ${i < shown ? "is-on" : ""}`}>
              <img src={t.src} alt="" loading="lazy" />
              <figcaption>{t.label}</figcaption>
            </figure>
          ))}
        </div>

        <div className="container earth-copy">
          <p className="earth-eyebrow">
            <span /> {globalReach.eyebrow}
          </p>
          <h2 className="earth-title">{title}</h2>
          <div className="earth-steps">
            {steps.map((s, i) => (
              <div key={s.key} className={`earth-step ${i === step ? "is-active" : ""}`} aria-hidden={i !== step}>
                <span className="earth-key">
                  0{i + 1} — {s.key}
                </span>
                <h3 className="earth-step-title">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="earth-nav" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.key} className={i <= step ? "is-on" : ""}>
                {s.key}
              </span>
            ))}
          </div>
        </div>

        <span className="earth-progress" aria-hidden="true">
          <span ref={bar} />
        </span>
      </div>
    </section>
  );
}
