import type { ElementType } from "react";
import Reveal from "./Reveal";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Words (exact match, punctuation ignored) to wrap in <em> for accent styling. */
  accent?: string[];
  id?: string;
};

/** Headline that rises word-by-word when scrolled into view. */
export default function SplitText({ text, as = "h2", className = "", accent = [], id }: Props) {
  const words = text.split(" ");
  const strip = (w: string) => w.replace(/[.,!?;:’'"“”]/g, "").toLowerCase();
  const acc = accent.map(strip);
  return (
    <Reveal as={as} id={id} className={`split-text ${className}`} threshold={0.3}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="w">
              <span style={{ ["--i" as string]: i }}>{acc.includes(strip(w)) ? <em>{w}</em> : w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Reveal>
  );
}
