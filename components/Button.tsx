import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

const styles = {
  primary: "bg-accent text-espresso hover:bg-accent-deep",
  secondary: "border border-edge bg-panel-2 text-cream hover:bg-edge",
  danger: "bg-red-600 text-cream hover:bg-red-700",
};

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
