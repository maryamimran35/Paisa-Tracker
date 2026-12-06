// Search, filter and sort. It is a plain <form method="get">, so the choices go into the URL
// (for example ?q=bill&category=...&sort=highest) and the SERVER page reads them. No client JavaScript needed.

interface FilterFormProps {
  categories: { id: string; name: string }[];
  values: { q: string; category: string; month: string; sort: string };
  resetHref: string;
}

const inputClass =
  "w-full rounded-xl border border-edge bg-espresso px-3 py-2.5 text-sm text-cream placeholder:text-soft focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

export default function FilterForm({ categories, values, resetHref }: FilterFormProps) {
  return (
    <form method="get" className="mb-4 space-y-3">
      <input type="search" name="q" defaultValue={values.q} placeholder="Search expenses" aria-label="Search expenses" className={inputClass} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <select name="category" defaultValue={values.category} aria-label="Category" className={inputClass}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input type="month" name="month" defaultValue={values.month} aria-label="Month" className={inputClass} />
        <select name="sort" defaultValue={values.sort} aria-label="Sort by" className={inputClass}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="highest">Highest amount</option>
          <option value="lowest">Lowest amount</option>
        </select>
      </div>
      <div className="flex gap-3">
        <button className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-espresso hover:bg-accent-deep">Apply</button>
        <a href={resetHref} className="rounded-xl border border-edge bg-panel-2 px-4 py-2.5 text-sm font-bold hover:bg-edge">
          Reset
        </a>
      </div>
    </form>
  );
}
