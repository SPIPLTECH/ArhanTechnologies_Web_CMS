import Link from "next/link";
import Reveal from "@/components/Reveal";
import ClipStrip from "@/components/ClipStrip";
import SplitText from "@/components/SplitText";
import VideoBg from "@/components/VideoBg";
import InquiryForm from "@/components/InquiryForm";
import type { Offering } from "@/lib/types";
import PageHero from "./PageHero";
import { OfferingCard, SectionHead } from "./Blocks";

type Props = { item: Offering; siblings: Offering[]; base: string; section: string };

export default function OfferingDetail({ item, siblings, base, section }: Props) {
  const related = siblings.filter((s) => s.slug !== item.slug).slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={item.kicker}
        title={item.title}
        text={item.tagline}
        image={item.image}
        crumbs={[
          { label: section, href: base },
          { label: item.title, href: `${base}/${item.slug}` },
        ]}
      />

      <section className="section">
        <div className="container split">
          <div>
            <Reveal variant="fade">
              <p className="eyebrow">Overview</p>
            </Reveal>
            <SplitText text={item.summary} className="t-h3 lead-head" as="p" />
            <Reveal delay={120} className="prose">
              {item.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
          <Reveal as="aside" variant="right" className="facts">
            <div className="facts-block">
              <p className="facts-label">Key benefits</p>
              <ul className="ticks">
                {item.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="facts-block">
              <p className="facts-label">Industries served</p>
              <div className="chips">
                {item.industries.map((x) => (
                  <span key={x} className="chip">
                    {x}
                  </span>
                ))}
              </div>
            </div>
            <Link href="#consult" className="btn btn--block">
              Talk to a specialist <span className="btn-arrow">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Capabilities" title="What we deliver." />
          <Reveal stagger className="caps">
            {item.capabilities.map((c, i) => (
              <div key={c.title} className="cap">
                <span className="cap-no">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="cap-title">{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {item.clips && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="In action" title={`${item.title} at work.`} />
            <ClipStrip item={item} />
          </div>
        </section>
      )}

      <section className="vband">
        <div className="vband-media">
          <VideoBg name={item.video} />
        </div>
        <div className="vband-shade" />
        <div className="container vband-inner">
          <Reveal variant="fade">
            <p className="eyebrow eyebrow--light">{item.kicker}</p>
          </Reveal>
          <SplitText text={item.tagline} className="t-h1" />
        </div>
      </section>

      <section className="section">
        <div className="container gallery">
          <Reveal variant="mask" className="gallery-item media g0">
            <img src={item.image} alt="" loading="lazy" />
          </Reveal>
          {item.gallery.slice(0, 2).map((g, i) => (
            <Reveal key={g} variant="mask" delay={(i + 1) * 120} className={`gallery-item media g${i + 1}`}>
              <img src={g} alt="" loading="lazy" />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="consult" className="section section--soft anchor">
        <div className="container split split--form">
          <div>
            <Reveal variant="fade">
              <p className="eyebrow">Talk to an expert</p>
            </Reveal>
            <SplitText text={`Let’s discuss your ${item.title.toLowerCase()} requirements.`} className="t-h2" />
            <Reveal delay={120}>
              <p className="t-lead t-muted">Share your challenge and our specialists will respond with ideas, references and next steps.</p>
            </Reveal>
          </div>
          <Reveal variant="right" className="form-card">
            <InquiryForm type="contact" fields={["company", "phone", "message"]} submitLabel="Request a consultation" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={section} title="Explore more." link={{ href: base, label: "View all" }} />
          <Reveal stagger className="grid-3">
            {related.map((r) => (
              <OfferingCard key={r.slug} item={r} base={base} index={siblings.indexOf(r)} />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
