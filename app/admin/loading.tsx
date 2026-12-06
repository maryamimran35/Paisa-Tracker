export default function Loading() {
  return (
    <div className="space-y-3" aria-busy="true">
      <div className="h-10 w-56 animate-pulse rounded-lg bg-panel" />
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="h-16 animate-pulse rounded-xl bg-panel" />
      ))}
    </div>
  );
}
