import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { formatDate } from "@/lib/content";
import type { NewsItem, Offering } from "@/lib/types";

type Head = { eyebrow: string; title: string; text?: string; link?: { href: string; label: string }; accent?: string[]; light?: boolean; center?: boolean };

export function SectionHead({ eyebrow, title, text, link, accent, light, center }: Head) {
  return (
    <div className={`shead ${light ? "shead--light" : ""} ${center ? "shead--center" : ""}`}>
      <div className="shead-main">
        <Reveal variant="fade">
          <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{eyebrow}</p>
        </Reveal>
        <SplitText text={title} accent={accent} />
      </div>
      {(text || link) && (
        <Reveal className="shead-side" delay={150}>
          {text && <p className="t-lead">{text}</p>}
          {link && (
            <Link href={link.href} className="link-arrow">
              {link.label}
              <span aria-hidden>→</span>
            </Link>
          )}
        </Reveal>
      )}
    </div>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="ico-arrow">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function OfferingCard({ item, base, index }: { item: Offering; base: string; index?: number }) {
  return (
    <Link href={`${base}/${item.slug}`} className="ocard">
      <span className="ocard-media media">
        <img src={item.image} alt="" loading="lazy" />
      </span>
      <span className="ocard-shade" />
      {index !== undefined && <span className="ocard-no">{String(index + 1).padStart(2, "0")}</span>}
      <span className="ocard-body">
        <span className="ocard-kicker">{item.kicker}</span>
        <span className="ocard-title">{item.title}</span>
        <span className="ocard-text">{item.summary}</span>
        <span className="ocard-go">
          Learn more <Arrow />
        </span>
      </span>
    </Link>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="ncard">
      <Link href={`/news/${item.slug}`}>
        <span className="ncard-media media">
          <img src={item.image} alt="" loading="lazy" />
        </span>
        <span className="ncard-meta">
          <span className="tag">{item.category}</span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </span>
        <span className="ncard-title">{item.title}</span>
        <span className="ncard-text">{item.excerpt}</span>
      </Link>
    </article>
  );
}

export function CtaBand({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="cta">
      <div className="cta-media media">
        <img src="/media/img/earth.webp" alt="" data-parallax="0.12" loading="lazy" />
      </div>
      <div className="container cta-inner">
        <div>
          <SplitText text={title} />
          <Reveal delay={150}>
            <p className="t-lead">{text}</p>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <Link href={href} className="btn btn--light btn--lg">
            {label}
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
