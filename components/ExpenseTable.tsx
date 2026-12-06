import type { ExpenseRow } from "@/lib/queries";
import EmptyState from "./EmptyState";
import ExpenseCard from "./ExpenseCard";

interface ExpenseTableProps {
  expenses: ExpenseRow[];
  showOwner?: boolean;
}

// A Server Component: it just draws the data it receives.
export default function ExpenseTable({ expenses, showOwner = false }: ExpenseTableProps) {
  if (expenses.length === 0) {
    return <EmptyState message="No expenses found" hint="Try a different search or add a new expense." />;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-panel-2 text-xs uppercase tracking-wide text-soft">
            <th className="rounded-l-lg px-3 py-2.5 font-bold">Expense</th>
            {showOwner && <th className="px-3 py-2.5 font-bold">Owner</th>}
            <th className="px-3 py-2.5 font-bold">Amount</th>
            <th className="px-3 py-2.5 font-bold">Category</th>
            <th className="hidden rounded-r-lg px-3 py-2.5 font-bold sm:table-cell">Date</th>
          </tr>
        </thead>
        <tbody>
          {/* .map() turns each expense into a row. "key" must be unique. */}
          {expenses.map((e) => (
            <ExpenseCard key={e.id} expense={e} showOwner={showOwner} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
