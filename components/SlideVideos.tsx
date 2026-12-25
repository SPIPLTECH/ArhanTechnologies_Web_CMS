"use client";

import { useEffect, useRef } from "react";
import { poster, vid } from "@/lib/content";

/**
 * Stack of slide videos where only the active one loads and plays.
 * Inactive slides keep their poster frame, so cross-fades stay smooth
 * without decoding several videos at once.
 */
export default function SlideVideos({ names, active }: { names: string[]; active: number }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        if (!v.src) v.src = vid(names[i]);
        v.play().catch(() => undefined);
      } else {
        // pause after the cross-fade finishes
        window.setTimeout(() => v.pause(), 1400);
      }
    });
  }, [active, names]);

  return (
    <>
      {names.map((n, i) => (
        <video
          key={n}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={i === active ? "is-active" : ""}
          poster={poster(n)}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "none"}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
