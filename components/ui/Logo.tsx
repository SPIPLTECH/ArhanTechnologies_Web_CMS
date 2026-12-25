import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label="Arhan Technologies — home">
      <img src="/media/logo-mark.png" alt="" width={34} height={39} />
      <span className="logo-text">
        <span className="logo-name">ARHAN</span>
        <span className="logo-sub">Technologies</span>
      </span>
    </Link>
  );
}
