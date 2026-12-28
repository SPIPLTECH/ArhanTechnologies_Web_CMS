import type { Metadata } from "next";
import EarthStory from "@/components/EarthStory";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import PageHero from "@/components/ui/PageHero";
import LocalNav from "@/components/ui/LocalNav";
import { CtaBand, SectionHead } from "@/components/ui/Blocks";
import { commitment, company, founderMessage, identity, mission, story, values, valuesIntro, vision } from "@/lib/content";

export const metadata: Metadata = { title: "About Arhan" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Arhan" title={company.identityLine} text={company.tagline} video="megacity" crumbs={[{ label: "About Arhan", href: "/about" }]} />
      <LocalNav
        items={[
          ["identity", "Our Identity"],
          ["values", "Vision, Mission & Values"],
          ["founder", "Message from Founder"],
          ["story", "Our Story"],
        ]}
      />

      <section id="identity" className="section anchor">
        <div className="container split">
          <div>
            <Reveal variant="fade">
              <p className="eyebrow">Our Identity</p>
            </Reveal>
            <SplitText text={identity.title} className="t-h2" />
            <Reveal delay={120} className="prose">
              {identity.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
          <Reveal variant="mask" className="media tall-img">
            <img src="/media/img/robot-cell.webp" alt="" />
          </Reveal>
        </div>
      </section>

      <EarthStory />

      <section id="values" className="section section--soft anchor">
        <div className="container">
          <Reveal stagger className="mv">
            {[
              { label: "Our Mission", d: mission },
              { label: "Our Vision", d: vision },
            ].map(({ label, d }) => (
              <div key={label} className="mv-card">
                <p className="eyebrow">{label}</p>
                <h3 className="t-h3">{d.title}</h3>
                {d.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our Values" title={valuesIntro} />
          <Reveal stagger className="values values--cards">
            {values.map((v) => (
              <div key={v.no} className="value">
                <span className="value-no">{v.no}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-tag">{v.tagline}</p>
                <p className="value-text">{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <Reveal className="commit">
            <p className="eyebrow">Our Commitment</p>
            <p className="t-h3 commit-title">{commitment.title}</p>
            <p className="t-lead t-muted">{commitment.text}</p>
          </Reveal>
        </div>
      </section>

      <section id="founder" className="section anchor flow">
        <div className="container founder">
          <Reveal variant="left" className="founder-card">
            <div className="founder-mono" aria-hidden>
              SR
            </div>
            <p className="founder-name">{company.founder.name}</p>
            <p className="founder-role">{company.founder.role}</p>
          </Reveal>
          <div className="founder-body">
            <Reveal variant="fade">
              <p className="eyebrow">Message from the Founder &amp; President</p>
            </Reveal>
            <SplitText as="blockquote" text={`“${founderMessage.quote}”`} className="founder-quote" />
            <Reveal className="prose">
              {founderMessage.paragraphs.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal className="founder-sign">
              <strong>{company.founder.name}</strong>
              <span>{company.founder.role}</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="story" className="section section--soft anchor flow">
        <div className="container">
          <SectionHead eyebrow="Our Story" title="From precision engineering to a global innovation group." center />
          <ol className="timeline">
            {story.map((m, i) => (
              <Reveal as="li" key={m.title} variant={i % 2 ? "right" : "left"} className="tl-item">
                <span className="tl-dot" aria-hidden />
                <span className="tl-year">{m.year}</span>
                <h3 className="tl-title">{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Shape the future with us." text="Partner with Arhan, join our team, or start a conversation." href="/collaborate" label="Collaborate with us" />
    </>
  );
}
