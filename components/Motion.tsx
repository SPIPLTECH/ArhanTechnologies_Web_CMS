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

  // Screen fit: re-run on every route, after fonts/media settle, and on resize.
  useEffect(() => {
    const run = () => fitScreens();
    const timers = [0, 350, 1200, 3000].map((t) => window.setTimeout(run, t));
    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(run, 160);
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(run).catch(() => undefined);
    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Screen fit                                                          */
/* ------------------------------------------------------------------ */
// Pinned scroll chapters and natural lists are left alone.
const SKIP = ".earth, .globe, .mh, .hs, .flow, [data-flow]";
const MIN_ZOOM = 0.8;

/**
 * On desktop, each top-level section becomes at least one screen tall with
 * its content centred. If a section's content is slightly taller than the
 * screen, the whole section is scaled down proportionally (CSS zoom, never
 * below 80 %) so nothing is cut off at the top or bottom. Sections that would
 * need more than that are long lists and simply scroll.
 */
function fitScreens() {
  // Keep whatever the visitor is looking at (a focused field, else the
  // section at the top of the screen) exactly where it is while re-fitting.
  const active = document.activeElement as HTMLElement | null;
  const anchor =
    active && active !== document.body && active.closest("main")
      ? active
      : Array.from(document.querySelectorAll<HTMLElement>("main > section, main > article")).find((s) => s.getBoundingClientRect().bottom > 0) ?? null;
  const before = anchor ? anchor.getBoundingClientRect().top : 0;
  const root = document.documentElement;
  const prevAnchor = root.style.overflowAnchor;
  root.style.overflowAnchor = "none";
  applyFit();
  if (anchor) {
    const shift = anchor.getBoundingClientRect().top - before;
    if (Math.abs(shift) > 0.5) window.scrollBy(0, shift);
  }
  root.style.overflowAnchor = prevAnchor;
}

function applyFit() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, main > article"));
  const desktop = window.innerWidth >= 1024 && window.innerHeight >= 520 && !window.matchMedia("(pointer: coarse)").matches;
  const header = document.querySelector("header");
  let hdr = header ? Math.round(header.getBoundingClientRect().height) : 0;
  // A sticky in-page sub-nav (e.g. programme tabs) also covers the screen top.
  const sub = document.querySelector<HTMLElement>("main > nav");
  if (sub && getComputedStyle(sub).position === "sticky") hdr += Math.round(sub.getBoundingClientRect().height);

  for (const s of sections) {
    // reset previous fit
    s.style.zoom = "";
    s.style.minHeight = "";
    s.classList.remove("is-screen");
    s.removeAttribute("data-fit");
  }
  if (!desktop) return;

  sections.forEach((s, i) => {
    if (s.matches(SKIP)) return;
    const first = i === 0;
    // The first section sits under the fixed header; the rest start below it.
    const avail = window.innerHeight - (first ? 0 : hdr);
    const natural = s.getBoundingClientRect().height;
    const display = getComputedStyle(s).display;
    const isCta = s.classList.contains("cta");

    if (natural <= avail + 1) {
      if (!isCta && !first) {
        s.style.minHeight = `${avail}px`;
        if (display === "block") s.classList.add("is-screen");
      }
      s.dataset.fit = "1";
      return;
    }
    const zoom = avail / natural;
    if (zoom < MIN_ZOOM) {
      s.dataset.fit = "flow"; // long-form content: let it scroll naturally
      return;
    }
    s.style.zoom = zoom.toFixed(4);
    // second pass: correct for any reflow caused by the zoom
    const after = s.getBoundingClientRect().height;
    if (after > avail + 1) {
      const z2 = zoom * (avail / after);
      if (z2 >= MIN_ZOOM) s.style.zoom = z2.toFixed(4);
    }
    s.dataset.fit = String(Number(s.style.zoom).toFixed(2));
  });
}
