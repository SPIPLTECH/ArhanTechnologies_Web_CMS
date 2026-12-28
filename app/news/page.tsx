import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/ui/PageHero";
import NewsBrowser from "@/components/ui/NewsBrowser";
import { Arrow } from "@/components/ui/Blocks";
import { formatDate, news } from "@/lib/content";

export const metadata: Metadata = { title: "News & Corporate Update" };

export default function News() {
  const [lead, ...rest] = [...news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        eyebrow="News & Corporate Update"
        title="Stories from Arhan."
        text="Corporate announcements, technology milestones and partnership news."
        image="/media/img/earth.webp"
        crumbs={[{ label: "News", href: "/news" }]}
      />
      <section className="section flow">
        <div className="container">
          <Reveal className="lead-news">
            <Link href={`/news/${lead.slug}`}>
              <span className="lead-news-media media">
                <img src={lead.image} alt="" />
              </span>
              <span className="lead-news-body">
                <span className="ncard-meta">
                  <span className="tag">{lead.category}</span>
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                </span>
                <span className="lead-news-title t-h2">{lead.title}</span>
                <span className="t-lead t-muted">{lead.excerpt}</span>
                <span className="link-arrow">
                  Read story <Arrow />
                </span>
              </span>
            </Link>
          </Reveal>
          <NewsBrowser items={rest} />
        </div>
      </section>
    </>
  );
}
