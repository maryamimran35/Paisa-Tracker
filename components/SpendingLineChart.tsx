// A line chart drawn with plain SVG. It is a Server Component: it only needs the data it is given.
import type { WeekTotal } from "@/lib/stats";
import Card from "./Card";

const W = 400; // chart width in SVG units
const H = 200; // chart height
const PAD = { left: 40, right: 12, top: 12, bottom: 28 };

interface SpendingLineChartProps {
  weeks: WeekTotal[];
}

export default function SpendingLineChart({ weeks }: SpendingLineChartProps) {
  const count = weeks.length;
  const top = Math.max(5000, Math.ceil(Math.max(...weeks.map((w) => w.total)) / 5000) * 5000);
  const x = (i: number) => PAD.left + (i * (W - PAD.left - PAD.right)) / (count - 1);
  const y = (v: number) => PAD.top + (1 - v / top) * (H - PAD.top - PAD.bottom);
  const points = weeks.map((w, i) => `${x(i)},${y(w.total)}`);
  const baseline = y(0);
  const area = `M ${x(0)},${baseline} L ${points.join(" L ")} L ${x(count - 1)},${baseline} Z`;
  const ticks = [0, 1, 2, 3, 4].map((n) => (top / 4) * n);

  return (
    <Card title="Spending over time" className="h-full">
      <p className="-mt-3 mb-3 text-sm text-soft">Total spent per week</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Line chart of weekly spending">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f28c28" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f28c28" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#4d3425" strokeWidth="1" />
            <text x={PAD.left - 6} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#c9b2a0">
              {t / 1000}k
            </text>
          </g>
        ))}
        <path d={area} fill="url(#areaFill)" />
        <polyline points={points.join(" ")} fill="none" stroke="#f28c28" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {weeks.map((w, i) => (
          <g key={`${w.label}-${i}`}>
            <circle cx={x(i)} cy={y(w.total)} r="4" fill="#ffd9a8" stroke="#2a1a12" strokeWidth="2">
              <title>{`${w.label}: Rs ${w.total.toLocaleString("en-US")}`}</title>
            </circle>
            {i % 2 === 0 && (
              <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="9" fill="#c9b2a0">
                {w.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </Card>
  );
}
