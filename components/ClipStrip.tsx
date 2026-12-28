import Reveal from "./Reveal";
import VideoBg from "./VideoBg";
import type { Offering } from "@/lib/types";

/** Three short process films for an offering, each with the caption it illustrates. */
export default function ClipStrip({ item, className = "" }: { item: Offering; className?: string }) {
  if (!item.clips?.length) return null;
  return (
    <Reveal stagger className={`clips ${className}`}>
      {item.clips.map((c, i) => (
        <figure key={c.video + i} className="clip">
          <div className="clip-media">
            <VideoBg name={c.video} />
            <span className="clip-no">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <figcaption>
            <span className="clip-title">{c.title}</span>
            <span className="clip-text">{c.text}</span>
          </figcaption>
        </figure>
      ))}
    </Reveal>
  );
}
