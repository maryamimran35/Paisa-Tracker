// A donut chart drawn with SVG circles. Each category is one circle "stroke" whose length is its share.
// Server Component: the data comes in as props.
import type { CategoryTotal } from "@/lib/stats";
import { formatPKR } from "@/lib/format";
import Card from "./Card";
import EmptyState from "./EmptyState";

interface CategoryDonutProps {
  title: string;
  rows: CategoryTotal[];
}

const RADIUS = 15.9155; // makes the circle's length exactly 100, so a 30% share = 30 units

export default function CategoryDonut({ title, rows }: CategoryDonutProps) {
  const total = rows.reduce((sum, r) => sum + r.amount, 0);
  if (total === 0) {
    return (
      <Card title={title} className="h-full">
        <EmptyState message="No expenses to chart yet" />
      </Card>
    );
  }

  // Each slice starts where the previous one ended. 25 puts the first slice at the top.
  const slices = rows.map((r, i) => {
    const before = rows.slice(0, i).reduce((sum, x) => sum + x.amount, 0);
    const percent = (r.amount / total) * 100;
    return { ...r, percent, dash: `${percent} ${100 - percent}`, offset: 25 - (before / total) * 100 };
  });

  return (
    <Card title={title} className="h-full">
      <div className="mx-auto w-full max-w-[220px]">
        <svg viewBox="0 0 42 42" role="img" aria-label="Donut chart of spending by category">
          <circle cx="21" cy="21" r={RADIUS} fill="none" stroke="#4d3425" strokeWidth="5" />
          {slices.map((s) => (
            <circle
              key={s.name}
              cx="21"
              cy="21"
              r={RADIUS}
              fill="none"
              stroke={s.color}
              strokeWidth="5"
              strokeDasharray={s.dash}
              strokeDashoffset={s.offset}
            >
              <title>{`${s.name}: ${formatPKR(s.amount)}`}</title>
            </circle>
          ))}
          <text x="21" y="20" textAnchor="middle" fontSize="3" fill="#c9b2a0">
            Total
          </text>
          <text x="21" y="25" textAnchor="middle" fontSize="4" fontWeight="700" fill="#fbf3ea">
            {formatPKR(total)}
          </text>
        </svg>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {slices.map((s) => (
          <li key={s.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
            <span className="truncate text-soft">{s.name}</span>
            <span className="ml-auto font-semibold tabular-nums">{Math.round(s.percent)}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
