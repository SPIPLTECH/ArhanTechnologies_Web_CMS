import Link from "next/link";
import Reveal from "@/components/Reveal";
import GlobeStory from "@/components/GlobeStory";
import SplitText from "@/components/SplitText";
import VideoBg from "@/components/VideoBg";
import Counter from "@/components/Counter";
import GlobalNetwork from "@/components/GlobalNetwork";
import HeroSlider from "@/components/ui/HeroSlider";
import IdentityTabs from "@/components/ui/IdentityTabs";
import Rail from "@/components/ui/Rail";
import { Arrow, CtaBand, NewsCard, OfferingCard, SectionHead } from "@/components/ui/Blocks";
import { collaborate, company, founderMessage, globalReach, identity, innovations, news, products, sustainability, values } from "@/lib/content";

export default function Home() {
  const latest = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <>
      <HeroSlider />

      {/* Intro + key figures */}
      <section className="section">
        <div className="container">
          <div className="intro">
            <div>
              <Reveal variant="fade">
                <p className="eyebrow">{company.identityLine}</p>
              </Reveal>
              <SplitText text={identity.title} className="t-h2" accent={["Values.", "Future."]} />
            </div>
            <Reveal className="intro-side" delay={150}>
              <p className="t-lead">{identity.paragraphs[0]}</p>
              <p className="t-muted">{identity.paragraphs[1]}</p>
              <Link href="/about" className="link-arrow">
                About Arhan <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>
          <Reveal stagger className="stats">
            {[
              [4, "Product & solution domains"],
              [5, "Original innovation platforms"],
              [3, "Collaboration networks"],
              [2, "Nations at the core — Japan & India"],
            ].map(([n, l]) => (
              <div className="stat" key={l as string}>
                <Counter to={n as number} className="stat-n" />
                <span className="stat-l">{l}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow="Products & Solutions"
            title="Technology that moves industry forward."
            text="World-class Japanese manufacturing technologies and process expertise — strengthening productivity, precision and global competitiveness."
            link={{ href: "/products", label: "All products & solutions" }}
          />
          <Reveal stagger className="grid-4">
            {products.map((p, i) => (
              <OfferingCard key={p.slug} item={p} base="/products" index={i} />
            ))}
          </Reveal>
        </div>
      </section>

      <GlobeStory />

      {/* Global network */}
      <section className="section global">
        <div className="container global-grid">
          <div className="global-copy">
            <Reveal variant="fade">
              <p className="eyebrow eyebrow--light">{globalReach.eyebrow}</p>
            </Reveal>
            <SplitText text={globalReach.title} className="t-h2" />
            <Reveal delay={150}>
              <p className="t-lead global-text">{globalReach.text}</p>
            </Reveal>

          </div>
          <GlobalNetwork className="global-map" />
        </div>
        <div className="container">
            <Reveal stagger className="global-points global-points--row">
              {globalReach.points.map((p) => (
                <div key={p.key} className="global-point">
                  <span className="global-key">{p.key}</span>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
        </div>
      </section>

      {/* Identity tabs */}
      <section className="section">
        <div className="container">
          <IdentityTabs />
        </div>
      </section>

      {/* Innovation rail */}
      <section className="section section--soft innov">
        <div className="container">
          <SectionHead
            eyebrow="Innovation"
            title="Original technologies for a better life."
            text="Beyond industry, we advance technologies that enhance quality of life and protect the environment."
            link={{ href: "/innovation", label: "Explore innovation" }}
          />
        </div>
        <Rail label="Innovation technologies">
          {innovations.map((x, i) => (
            <Link key={x.slug} href={`/innovation/${x.slug}`} className="icard">
              <span className="icard-media media">
                <img src={x.image} alt="" loading="lazy" />
              </span>
              <span className="icard-body">
                <span className="icard-no">0{i + 1}</span>
                <span className="icard-kicker">{x.kicker}</span>
                <span className="icard-title">{x.title}</span>
                <span className="icard-text">{x.tagline}</span>
                <span className="icard-go">
                  Discover <Arrow />
                </span>
              </span>
            </Link>
          ))}
        </Rail>
      </section>

      {/* Sustainability */}
      <section className="sus">
        <div className="sus-media">
          <VideoBg name="campus-aerial" />
        </div>
        <div className="sus-shade" />
        <div className="container sus-inner">
          <div className="sus-head">
            <Reveal variant="fade">
              <p className="eyebrow eyebrow--light">Sustainability</p>
            </Reveal>
            <SplitText text={sustainability.headline} className="t-h1" />
            <Reveal delay={150}>
              <p className="t-lead">{sustainability.intro}</p>
            </Reveal>
          </div>
          <Reveal stagger className="sus-pillars">
            {sustainability.pillars.map((p, i) => (
              <Link key={p.id} href={`/sustainability#${p.id}`} className="sus-pillar">
                <span className="sus-no">0{i + 1}</span>
                <span className="sus-title">{p.title}</span>
                <span className="sus-text">{p.tagline}</span>
                <Arrow />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our Values" title="Our principles. Our strength. Our commitment." link={{ href: "/about#values", label: "Vision, Mission & Values" }} />
          <Reveal stagger className="values">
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

      {/* Founder */}
      <section className="founder-band">
        <div className="container founder-band-inner">
          <Reveal variant="scale" className="founder-band-mono">
            <span>SR</span>
          </Reveal>
          <div>
            <Reveal variant="fade">
              <p className="eyebrow">Message from the Founder</p>
            </Reveal>
            <SplitText as="blockquote" text={`“${founderMessage.quote}”`} className="founder-band-quote" />
            <Reveal delay={200} className="founder-band-by">
              <strong>{company.founder.name}</strong>
              <span>{company.founder.role}</span>
              <Link href="/about#founder" className="link-arrow">
                Read the full message <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Collaborate */}
      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Collaborate with Us" title="Grow together across borders." link={{ href: "/collaborate", label: "All programmes" }} />
          <Reveal stagger className="grid-3">
            {collaborate.map((c) => (
              <Link key={c.id} href={`/collaborate#${c.id}`} className="collab">
                <span className="collab-media media">
                  <img src={c.image} alt="" loading="lazy" />
                </span>
                <span className="collab-title">{c.title}</span>
                <span className="collab-text">{c.tagline}</span>
                <span className="link-arrow">
                  Learn more <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* News */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="News & Corporate Update" title="Latest from Arhan." link={{ href: "/news", label: "All news" }} />
          <Reveal stagger className="grid-3">
            {latest.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title="Build your next breakthrough with Arhan." text="Talk to our team about technologies, partnerships or careers." href="/contact" label="Get in touch" />
    </>
  );
}
