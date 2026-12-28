import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import CareersBoard from "@/components/CareersBoard";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/Blocks";
import { careersIntro, values } from "@/lib/content";

export const metadata: Metadata = { title: "Careers" };

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title={careersIntro.headline} text={careersIntro.text} video="engineers-floor" crumbs={[{ label: "Careers", href: "/careers" }]} />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why Arhan" title="A career that connects nations and industries." />
          <Reveal stagger className="grid-4">
            {careersIntro.perks.map((p, i) => (
              <div key={p.title} className="perk">
                <span className="perk-no">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h4">{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="positions" className="section section--soft anchor flow">
        <div className="container container--narrow">
          <SectionHead eyebrow="Positions" title="Current openings." />
          <CareersBoard />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Life at Arhan" title="Guided by four values." center />
          <Reveal stagger className="values">
            {values.map((v) => (
              <div key={v.no} className="value">
                <span className="value-no">{v.no}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-text">{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="associate" className="section section--soft anchor">
        <div className="container split split--form">
          <div>
            <Reveal variant="fade">
              <p className="eyebrow">Become an Associate</p>
            </Reveal>
            <SplitText text={careersIntro.associate.title} className="t-h2" />
            <Reveal delay={120}>
              <p className="t-lead t-muted">{careersIntro.associate.text}</p>
            </Reveal>
            <Reveal variant="mask" className="media wide-img">
              <img src="/media/video/hmi-engineer.jpg" alt="" loading="lazy" />
            </Reveal>
          </div>
          <Reveal variant="right" className="form-card">
            <InquiryForm
              type="associate"
              fields={["phone", "company", "interest", "message"]}
              interestOptions={["Machine Tools & Automation", "Mechatronics", "Material Handling", "Semiconductor", "Innovation Technologies"]}
              messageLabel="Your background and expertise"
              submitLabel="Apply as associate"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
