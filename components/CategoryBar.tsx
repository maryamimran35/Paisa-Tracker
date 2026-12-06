interface CategoryBarProps {
  label: string;
  amount: string;
  percent: number;
  color: string;
}

export default function CategoryBar({ label, amount, percent, color }: CategoryBarProps) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-semibold text-cream">{label}</span>
        <span className="tabular-nums text-soft">
          {amount} · {percent}%
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-edge">
        <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
