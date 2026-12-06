interface SummaryCardProps {
  label: string;
  value: string;
  hint?: string;
  variant?: "pink" | "purple" | "dark";
  accent?: string; // optional coloured dot next to the label
}

const variants = {
  pink: "border-transparent bg-accent text-espresso",
  purple: "border-transparent bg-linear-to-br from-caramel to-mocha text-cream",
  dark: "border-edge bg-panel text-cream",
};

// A small stat box: label, big number, small hint.
export default function SummaryCard({ label, value, hint, variant = "dark", accent }: SummaryCardProps) {
  return (
    <div className={`rounded-2xl border p-5 ${variants[variant]}`}>
      <p className="flex items-center gap-2 text-sm font-semibold opacity-80">
        {accent && <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />}
        {label}
      </p>
      <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">{value}</p>
      {hint && <p className="mt-1 text-xs opacity-70">{hint}</p>}
    </div>
  );
}
