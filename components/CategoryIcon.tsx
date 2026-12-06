import Image from "next/image";

const KNOWN = ["Food", "Transport", "Bills", "Shopping", "Education", "Health", "Entertainment"];

interface CategoryIconProps {
  name: string;
  color: string;
  size?: number;
}

// Our seeded categories have an icon image. Categories an admin adds get a coloured letter instead.
export default function CategoryIcon({ name, color, size = 36 }: CategoryIconProps) {
  if (KNOWN.includes(name)) {
    return <Image src={`/icons/${name}.svg`} alt={`${name} icon`} width={size} height={size} className="shrink-0" />;
  }
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-xl font-bold text-espresso"
      style={{ width: size, height: size, backgroundColor: color }}
      aria-hidden="true"
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
