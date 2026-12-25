import Reveal from "./Reveal";
import { WORLD_DOTS } from "@/lib/worldDots";

/* Equirectangular projection matching worldDots.ts: x = lon + 180, y = 80 - lat */
const P = (lon: number, lat: number) => [lon + 180, 80 - lat] as const;

const JAPAN = P(139.7, 35.7);
const INDIA = P(76.5, 19.5);
const MARKETS = [P(10, 50), P(54, 24.5), P(104, 1.5), P(-96, 39), P(147, -31), P(-47, -15), P(30, -2)];

const dotsPath = WORLD_DOTS.split(" ")
  .map((p) => `M${p}h0`)
  .join("");

function arc(a: readonly [number, number], b: readonly [number, number], lift = 0.28) {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * lift;
  return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
}

/**
 * Dot-matrix world map showing the Japan → India technology bridge and
 * connections to global markets. Theme via --map-* CSS variables.
 */
export default function GlobalNetwork({ className = "", labels = true }: { className?: string; labels?: boolean }) {
  const main = arc(JAPAN, INDIA, 0.45);
  const links = [...MARKETS.slice(0, 3).map((m) => arc(INDIA, m)), ...MARKETS.slice(3).map((m) => arc(JAPAN, m, 0.22))];
  return (
    <Reveal variant="fade" className={`gnet ${className}`} threshold={0.25}>
      <svg viewBox="10 0 360 140" role="img" aria-label="Map connecting Japan, India and global markets">
        <path className="gnet-dots" d={dotsPath} />
        {links.map((d, i) => (
          <g key={i}>
            <path className="gnet-arc gnet-draw" d={d} style={{ transitionDelay: `${0.6 + i * 0.12}s` }} pathLength={400} />
            <path className="gnet-flow" d={d} style={{ animationDelay: `${i * 0.45}s` }} pathLength={143} />
          </g>
        ))}
        <path className="gnet-arc gnet-arc--main gnet-draw" d={main} pathLength={400} />
        <path className="gnet-flow" d={main} pathLength={143} style={{ strokeWidth: 1.4 }} />
        {MARKETS.map(([x, y], i) => (
          <g key={i}>
            <circle className="gnet-pulse" cx={x} cy={y} r={1.4} style={{ animationDelay: `${i * 0.35}s` }} />
            <circle className="gnet-node" cx={x} cy={y} r={1.1} opacity={0.85} />
          </g>
        ))}
        {[JAPAN, INDIA].map(([x, y], i) => (
          <g key={i}>
            <circle className="gnet-pulse" cx={x} cy={y} r={2} style={{ animationDelay: `${i * 0.8}s` }} />
            <circle className="gnet-node" cx={x} cy={y} r={1.9} />
          </g>
        ))}
        {labels && (
          <>
            <text className="gnet-label" x={JAPAN[0] + 4} y={JAPAN[1] - 3}>
              JAPAN
            </text>
            <text className="gnet-label gnet-sub" x={JAPAN[0] + 4} y={JAPAN[1] + 1.5}>
              Technology
            </text>
            <text className="gnet-label" x={INDIA[0] - 4} y={INDIA[1] + 8} textAnchor="end">
              INDIA
            </text>
            <text className="gnet-label gnet-sub" x={INDIA[0] - 4} y={INDIA[1] + 12.5} textAnchor="end">
              Industry
            </text>
          </>
        )}
      </svg>
    </Reveal>
  );
}
