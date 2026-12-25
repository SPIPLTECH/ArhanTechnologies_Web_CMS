"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Global motion runtime: Lenis smooth scrolling (desktop pointers only),
 * scroll-progress bar, [data-parallax] elements and offset-aware anchor links.
 * Work is only done when the scroll position actually changes.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const lenis = reduce || touch ? null : new Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    const parallax = !reduce && !touch;
    let raf = 0;
    let lastY = -1;
    let lastH = -1;
    let targets: HTMLElement[] = [];
    const collect = () => (targets = parallax ? Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")) : []);
    collect();
    const mo = new MutationObserver(() => collect());
    mo.observe(document.body, { childList: true, subtree: true });

    const update = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight;
      if (y === lastY && h === lastH) return;
      lastY = y;
      lastH = h;
      const max = h - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (!targets.length) return;
      const vh = window.innerHeight;
      for (const el of targets) {
        const parent = el.parentElement;
        if (!parent) continue;
        const r = parent.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const speed = Number(el.dataset.parallax) || 0.12;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(-p * speed * 100).toFixed(2)}%, 0)`;
      }
    };

    const loop = (t: number) => {
      lenis?.raf(t);
      update();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const hashOnly = href.startsWith("#");
      const samePage = href.includes("#") && href.split("#")[0] === window.location.pathname;
      if (!hashOnly && !samePage) return;
      const target = document.getElementById(href.split("#")[1]);
      if (!target) return;
      e.preventDefault();
      const offset = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hdr-h")) || 80) - 60;
      if (lenis) lenis.scrollTo(target, { offset });
      else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", `#${target.id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      document.removeEventListener("click", onClick);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
