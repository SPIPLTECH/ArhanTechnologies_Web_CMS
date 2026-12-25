import type { ReactNode } from "react";

/** Infinite horizontal ticker. Items are duplicated for a seamless loop. */
export default function Marquee({ items, className = "", separator }: { items: ReactNode[]; className?: string; separator?: ReactNode }) {
  const row = (key: string) =>
    items.map((it, i) => (
      <span key={`${key}-${i}`} className="marquee-item">
        {it}
        {separator && <span className="marquee-sep">{separator}</span>}
      </span>
    ));
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
