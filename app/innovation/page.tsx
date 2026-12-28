import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/ui/PageHero";
import { CtaBand, OfferingCard, SectionHead } from "@/components/ui/Blocks";
import { innovations } from "@/lib/content";

export const metadata: Metadata = { title: "Innovation" };

export default function Innovation() {
  return (
    <>
      <PageHero
        eyebrow="Innovation"
        title="Original technologies for a better world."
        text="Innovative technologies that enhance quality of life, protect the environment and support the well-being of all living beings."
        video="water-reactors"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />
      <section className="section flow">
        <div className="container">
          <SectionHead eyebrow="Innovation platforms" title="From the lab to everyday life." text="Built on Japanese research and adapted for Indian industries and communities." />
          <Reveal stagger className="grid-3">
            {innovations.map((p, i) => (
              <OfferingCard key={p.slug} item={p} base="/innovation" index={i} />
            ))}
          </Reveal>
        </div>
      </section>
      <CtaBand title="Pilot an Arhan technology." text="Work with us to trial water, coating or photocatalyst technologies at your site." href="/contact" label="Start a pilot" />
    </>
  );
}
