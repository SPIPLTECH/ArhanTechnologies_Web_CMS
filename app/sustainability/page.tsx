import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import VideoBg from "@/components/VideoBg";
import PageHero from "@/components/ui/PageHero";
import LocalNav from "@/components/ui/LocalNav";
import { CtaBand, SectionHead } from "@/components/ui/Blocks";
import { innovations, sustainability } from "@/lib/content";

export const metadata: Metadata = { title: "Sustainability" };

export default function Sustainability() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title={sustainability.headline} text={sustainability.intro} video="campus-aerial" crumbs={[{ label: "Sustainability", href: "/sustainability" }]} />
      <LocalNav items={sustainability.pillars.map((p) => [p.id, p.title] as [string, string])} />

      {sustainability.pillars.map((p, i) => (
        <section key={p.id} id={p.id} className={`section anchor ${i % 2 ? "section--soft" : ""}`}>
          <div className={`container zig ${i % 2 ? "zig--rev" : ""}`}>
            <Reveal variant="mask" className="zig-media media">
              <VideoBg name={p.video} />
            </Reveal>
            <div className="zig-body">
              <Reveal variant="fade">
                <p className="eyebrow">
                  {String(i + 1).padStart(2, "0")} — {p.title}
                </p>
              </Reveal>
              <SplitText text={p.tagline} className="t-h2" />
              <Reveal delay={120}>
                <p className="t-lead t-muted">{p.text}</p>
                <ul className="ticks">
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Technologies for the planet" title="Innovation that supports our environmental goals." center />
          <Reveal stagger className="mini-grid">
            {innovations.map((x) => (
              <Link key={x.slug} href={`/innovation/${x.slug}`} className="mini">
                <span className="media">
                  <img src={x.image} alt="" loading="lazy" />
                </span>
                <span className="mini-title">{x.title}</span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let’s make sustainable industry the standard." text="Partner with us on energy, water and clean-technology projects." href="/collaborate" label="Collaborate" />
    </>
  );
}
