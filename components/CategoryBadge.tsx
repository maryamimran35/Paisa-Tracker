interface CategoryBadgeProps {
  name: string;
  color: string;
}

// Small coloured label. "26" at the end of the colour makes the background see-through.
export default function CategoryBadge({ name, color }: CategoryBadgeProps) {
  return (
    <span className="inline-block rounded-md px-2 py-0.5 text-xs font-semibold" style={{ backgroundColor: `${color}26`, color }}>
      {name}
    </span>
  );
}
