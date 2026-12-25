"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

export type RevealVariant = "up" | "fade" | "left" | "right" | "scale" | "mask" | "wipe";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variant?: RevealVariant;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: boolean;
  delay?: number;
  style?: CSSProperties;
  id?: string;
  threshold?: number;
};

/** Adds `is-in` when the element enters the viewport. Animation styles live in foundation.css. */
export default function Reveal({ children, as: Tag = "div", className = "", variant = "up", stagger, delay = 0, style, id, threshold = 0.15 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={stagger ? undefined : variant}
      className={`reveal ${stagger ? "stagger" : ""} ${className}`}
      style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}
