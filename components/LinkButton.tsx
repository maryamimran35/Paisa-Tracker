import Link from "next/link";
import type { ReactNode } from "react";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export default function LinkButton({ href, children, variant = "primary" }: LinkButtonProps) {
  const style =
    variant === "primary"
      ? "bg-accent text-espresso hover:bg-accent-deep"
      : "border border-edge bg-panel-2 text-cream hover:bg-edge";
  return (
    <Link href={href} className={`inline-block rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${style}`}>
      {children}
    </Link>
  );
}
