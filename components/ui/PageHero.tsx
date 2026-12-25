import Link from "next/link";
import VideoBg from "@/components/VideoBg";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  image?: string;
  video?: string;
  crumbs?: { label: string; href: string }[];
};

export default function PageHero({ eyebrow, title, text, image, video, crumbs = [] }: Props) {
  return (
    <section className="phero">
      <div className="phero-media">
        <div className="phero-media-inner" data-parallax="0.18">
          {video ? <VideoBg name={video} /> : image ? <img src={image} alt="" /> : null}
        </div>
      </div>
      <div className="phero-shade" />
      <div className="container phero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href}>
              <span className="crumbs-sep" aria-hidden>
                /
              </span>
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1>{title}</h1>
        {text && <p className="phero-text t-lead">{text}</p>}
      </div>
    </section>
  );
}
