import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/ui/PageHero";
import { Arrow, CtaBand, SectionHead } from "@/components/ui/Blocks";
import { products } from "@/lib/content";

export const metadata: Metadata = { title: "Products & Solutions" };

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products & Solutions"
        title="Precision. Automation. Intelligence."
        text="World-class Japanese manufacturing technologies and process expertise for Indian industries."
        video="robot-tending"
        crumbs={[{ label: "Products & Solutions", href: "/products" }]}
      />
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our portfolio"
            title="Four domains, one integrated partner."
            text="From a single machine to a fully connected factory — we engineer, integrate and support solutions across the production value chain."
          />
          <div className="rows">
            {products.map((p, i) => (
              <Reveal key={p.slug} className={`row ${i % 2 ? "row--rev" : ""}`}>
                <Link href={`/products/${p.slug}`} className="row-media media">
                  <img src={p.image} alt="" loading="lazy" />
                </Link>
                <div className="row-body">
                  <span className="row-no">0{i + 1}</span>
                  <p className="eyebrow">{p.kicker}</p>
                  <h2 className="t-h2">{p.title}</h2>
                  <p className="t-lead t-muted">{p.summary}</p>
                  <ul className="ticks ticks--inline">
                    {p.benefits.slice(0, 3).map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <Link href={`/products/${p.slug}`} className="btn btn--outline">
                    View details <Arrow />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Not sure where to start?" text="Our engineers will study your process and recommend the right solution." href="/contact" label="Talk to an engineer" />
    </>
  );
}
