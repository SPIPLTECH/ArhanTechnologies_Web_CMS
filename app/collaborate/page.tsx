import type { Metadata } from "next";
import { Fragment } from "react";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/ui/PageHero";
import LocalNav from "@/components/ui/LocalNav";
import { collaborate } from "@/lib/content";

export const metadata: Metadata = { title: "Collaborate with Us" };

export default function Collaborate() {
  return (
    <>
      <PageHero
        eyebrow="Collaborate with Us"
        title="Partnerships with trust. Progress for generations."
        text="We measure our success by the opportunities we build for partners and entrepreneurs."
        video="train"
        crumbs={[{ label: "Collaborate", href: "/collaborate" }]}
      />
      <LocalNav items={collaborate.map((c) => [c.id, c.title] as [string, string])} />

      {collaborate.map((c, i) => (
        <Fragment key={c.id}>
          {/* Screen 1 — the programme */}
          <section id={c.id} className={`section anchor ${i % 2 ? "section--soft" : ""}`}>
            <div className={`container zig ${i % 2 ? "zig--rev" : ""}`}>
              <Reveal variant="mask" className="zig-media media">
                <img src={c.image} alt="" loading="lazy" />
              </Reveal>
              <div className="zig-body">
                <Reveal variant="fade">
                  <p className="eyebrow">Programme 0{i + 1}</p>
                </Reveal>
                <SplitText text={c.title} className="t-h2" />
                <Reveal delay={120}>
                  <p className="t-lead">{c.tagline}</p>
                  <p className="t-muted">{c.text}</p>
                  <ul className="ticks">
                    {c.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Screen 2 — apply */}
          <section className={`section ${i % 2 ? "section--soft" : ""}`}>
            <div className="container">
              <Reveal className="form-card form-card--wide">
                <div className="form-card-head">
                  <p className="eyebrow">Apply</p>
                  <h3 className="t-h3">{c.title}</h3>
                  <p className="t-muted">Our team reviews every application and responds within a few working days.</p>
                </div>
                <InquiryForm type={c.type} fields={["company", "phone", "country", "message"]} messageLabel="Tell us about you and your goals" submitLabel="Submit application" />
              </Reveal>
            </div>
          </section>
        </Fragment>
      ))}
    </>
  );
}
