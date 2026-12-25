"use client";

import { useEffect, useRef } from "react";
import { poster, vid } from "@/lib/content";

/**
 * Muted looping background video. Loads and plays only while on screen
 * (keeps phones smooth and saves data); shows the poster otherwise.
 */
export default function VideoBg({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = vid(name);
          v.play().catch(() => undefined);
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [name]);

  return <video ref={ref} key={name} className={className} poster={poster(name)} muted loop playsInline preload="none" aria-hidden="true" />;
}
