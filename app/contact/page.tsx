import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import InquiryForm from "@/components/InquiryForm";
import GlobalNetwork from "@/components/GlobalNetwork";
import PageHero from "@/components/ui/PageHero";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s start a conversation."
        text="Questions about our technologies, partnerships or careers? Our team is here to help."
        image="/media/img/aircraft.webp"
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <section className="section">
        <div className="container split split--form">
          <Reveal className="form-card">
            <h2 className="t-h3 form-title">Send us a message</h2>
            <InquiryForm
              type="contact"
              fields={["phone", "company", "country", "interest", "message"]}
              interestOptions={["Products & Solutions", "Innovation Technologies", "Sustainability", "Partnership", "Careers", "Media", "Other"]}
              submitLabel="Send message"
            />
          </Reveal>
          <Reveal as="aside" variant="right" stagger className="offices">
            {company.offices.map((o) => (
              <div key={o.city} className="office">
                <p className="facts-label">{o.label}</p>
                <h3 className="t-h3">{o.city}</h3>
                {o.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
            <div className="office">
              <p className="facts-label">Direct</p>
              <p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
              <p>{company.phone}</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section global global--compact">
        <div className="container">
          <GlobalNetwork className="global-map" />
        </div>
      </section>
    </>
  );
}
