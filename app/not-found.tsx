import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section nf">
      <div className="container container--narrow">
        <p className="eyebrow">Error 404</p>
        <h1>This page has moved on.</h1>
        <p className="t-lead t-muted">The page you are looking for doesn&apos;t exist. Let&apos;s get you back on track.</p>
        <Link href="/" className="btn">
          Back to home <span className="btn-arrow">→</span>
        </Link>
      </div>
    </section>
  );
}
