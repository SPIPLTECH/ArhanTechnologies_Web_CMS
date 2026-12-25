"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";

/** Horizontal scroll-snap rail with prev/next buttons and a progress line. */
export default function Rail({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setP(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + 24), behavior: "smooth" });
  };

  return (
    <div className="rail">
      <div className="rail-track" ref={ref} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="container rail-ctrl">
        <span className="rail-progress">
          <span style={{ transform: `scaleX(${0.2 + p * 0.8})` }} />
        </span>
        <span className="rail-btns">
          <button onClick={() => go(-1)} aria-label="Previous" disabled={p <= 0.01}>
            ←
          </button>
          <button onClick={() => go(1)} aria-label="Next" disabled={p >= 0.99}>
            →
          </button>
        </span>
      </div>
    </div>
  );
}
