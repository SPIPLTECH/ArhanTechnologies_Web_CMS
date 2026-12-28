import Link from "next/link";
import { company, nav } from "@/lib/content";
import InquiryForm from "@/components/InquiryForm";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr-top">
          <div className="ftr-brand">
            <Logo light />
            <p className="ftr-tag">{company.tagline}</p>
          </div>
          <div className="ftr-news">
            <p className="ftr-label">Subscribe to corporate updates</p>
            <InquiryForm type="newsletter" inline submitLabel="Subscribe" />
          </div>
        </div>
        <div className="ftr-cols">
          {nav.map((n) => (
            <div key={n.href} className="ftr-col">
              <Link href={n.href} className="ftr-head">
                {n.label}
              </Link>
              {n.children && (
                <ul>
                  {n.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="ftr-bottom">
          <span>
            © {new Date().getFullYear()} {company.group}. All rights reserved.
          </span>
          <span className="ftr-links">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <Link href="/contact">Contact</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/news">News</Link>
            <Link href="/admin">Admin</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
