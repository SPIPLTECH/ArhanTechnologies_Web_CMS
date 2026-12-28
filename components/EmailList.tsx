import { company } from "@/lib/content";

/** Department email addresses (arhan.co.in) as tappable mailto links. */
export default function EmailList({ className = "" }: { className?: string }) {
  return (
    <ul className={`email-list ${className}`}>
      {company.emails.map((e) => (
        <li key={e.address}>
          <span className="email-label">{e.label}</span>
          <a className="email-addr" href={`mailto:${e.address}`}>
            {e.address}
          </a>
        </li>
      ))}
    </ul>
  );
}
