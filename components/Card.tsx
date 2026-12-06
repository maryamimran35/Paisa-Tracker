import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  action?: ReactNode; // optional element on the right of the title, e.g. a link
  children: ReactNode;
  className?: string;
}

// The dark rounded box used all over the app.
export default function Card({ title, action, children, className = "" }: CardProps) {
  return (
    <section className={`rounded-2xl border border-edge bg-panel p-5 sm:p-6 ${className}`}>
      {title && (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-cream">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
