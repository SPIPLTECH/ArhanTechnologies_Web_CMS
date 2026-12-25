"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { innovations, nav, products } from "@/lib/content";
import Logo from "./Logo";

const feature: Record<string, { img: string; title: string; href: string }> = {
  "/about": { img: "/media/img/robot-cell.webp", title: "Our Identity. Our Purpose. Our Future.", href: "/about" },
  "/products": { img: products[0].image, title: products[0].tagline, href: "/products" },
  "/sustainability": { img: "/media/img/green-campus.webp", title: "Progress that protects the planet.", href: "/sustainability" },
  "/innovation": { img: innovations[4].image, title: innovations[4].tagline, href: "/innovation" },
  "/collaborate": { img: "/media/img/bullet-train.webp", title: "Partnerships with trust.", href: "/collaborate" },
  "/careers": { img: "/media/img/research-lab.webp", title: "Build what's next with us.", href: "/careers" },
};

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const overHero = pathname === "/" && !scrolled && openIdx === null && !menu;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setOpenIdx(null);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const open = openIdx !== null ? nav[openIdx] : null;

  return (
    <header className={`hdr ${overHero ? "hdr--clear" : ""} ${scrolled ? "hdr--scrolled" : ""}`} onMouseLeave={() => setOpenIdx(null)}>
      <div className="container hdr-inner">
        <Logo light={overHero} />
        <nav className="hdr-nav" aria-label="Primary">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hdr-link ${pathname.startsWith(item.href) ? "is-active" : ""} ${openIdx === i ? "is-open" : ""}`}
              onMouseEnter={() => setOpenIdx(item.children ? i : null)}
              onFocus={() => setOpenIdx(item.children ? i : null)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn--sm hdr-cta">
          Contact
        </Link>
        <button className={`burger ${menu ? "is-open" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
          <span />
          <span />
        </button>
      </div>

      <div className={`mega ${open?.children ? "is-open" : ""}`} onMouseEnter={() => openIdx !== null && setOpenIdx(openIdx)}>
        {open?.children && (
          <div className="container mega-inner" key={open.href}>
            <div className="mega-intro">
              <p className="eyebrow">{open.label}</p>
              <Link href={open.href} className="mega-title">
                {open.label}
                <span aria-hidden>→</span>
              </Link>
            </div>
            <ul className="mega-list">
              {open.children.map((c, i) => (
                <li key={c.href} style={{ animationDelay: `${i * 40}ms` }}>
                  <Link href={c.href} onClick={() => setOpenIdx(null)}>
                    <strong>{c.label}</strong>
                    {c.text && <span>{c.text}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            {feature[open.href] && (
              <Link href={feature[open.href].href} className="mega-feature">
                <span className="media">
                  <img src={feature[open.href].img} alt="" />
                </span>
                <span className="mega-feature-text">{feature[open.href].title}</span>
              </Link>
            )}
          </div>
        )}
      </div>

      <div className={`drawer ${menu ? "is-open" : ""}`}>
        <div className="container drawer-inner">
          {nav.map((item, i) => (
            <details key={item.href} className="drawer-group" style={{ transitionDelay: `${i * 40}ms` }}>
              <summary>
                {item.label}
                <span aria-hidden>+</span>
              </summary>
              <div className="drawer-links">
                <Link href={item.href}>Overview</Link>
                {item.children?.map((c) => (
                  <Link key={c.href} href={c.href}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <Link href="/contact" className="btn drawer-cta">
            Contact us
          </Link>
        </div>
      </div>
    </header>
  );
}
