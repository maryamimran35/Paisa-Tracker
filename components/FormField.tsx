import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}

export const inputClass =
  "w-full rounded-xl border border-edge bg-espresso px-3 py-2.5 text-sm text-cream placeholder:text-soft focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

// A label, an input (children) and an error message.
export default function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-cream">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
