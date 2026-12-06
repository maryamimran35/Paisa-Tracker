interface EmptyStateProps {
  message: string;
  hint?: string;
}

export default function EmptyState({ message, hint }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-edge p-8 text-center">
      <p className="text-lg font-extrabold text-cream">{message}</p>
      {hint && <p className="mt-1 text-sm text-soft">{hint}</p>}
    </div>
  );
}
