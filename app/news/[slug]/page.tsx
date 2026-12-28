import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { NewsCard, SectionHead } from "@/components/ui/Blocks";
import { findNews, formatDate, news } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findNews((await params).slug);
  return item ? { title: item.title, description: item.excerpt } : {};
}

export default async function NewsArticle({ params }: Props) {
  const item = findNews((await params).slug);
  if (!item) notFound();
  const more = news.filter((n) => n.slug !== item.slug).slice(0, 3);
  return (
    <>
      <article className="article flow">
        <div className="container container--narrow">
          <nav className="crumbs crumbs--dark" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumbs-sep">/</span>
            <Link href="/news">News</Link>
          </nav>
          <Reveal className="ncard-meta">
            <span className="tag">{item.category}</span>
            <time dateTime={item.date}>{formatDate(item.date)}</time>
          </Reveal>
          <Reveal as="h1" delay={80}>
            {item.title}
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lead t-muted">{item.excerpt}</p>
          </Reveal>
        </div>
        <div className="container">
          <Reveal variant="mask" className="article-img media">
            <img src={item.image} alt="" />
          </Reveal>
        </div>
        <div className="container container--narrow prose prose--article">
          {item.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link href="/news" className="link-arrow">
            ← Back to all news
          </Link>
        </div>
      </article>
      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Keep reading" title="More news." />
          <Reveal stagger className="grid-3">
            {more.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
