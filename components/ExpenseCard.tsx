import Link from "next/link";
import type { ExpenseRow } from "@/lib/queries";
import { formatDateObj, formatPKR } from "@/lib/format";
import CategoryBadge from "./CategoryBadge";
import CategoryIcon from "./CategoryIcon";

interface ExpenseCardProps {
  expense: ExpenseRow;
  showOwner?: boolean; // admins see who the expense belongs to
}

// One row of the expenses table.
export default function ExpenseCard({ expense, showOwner = false }: ExpenseCardProps) {
  return (
    <tr className="border-b border-edge/60 last:border-0 hover:bg-panel-2">
      <td className="px-3 py-3">
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CategoryIcon name={expense.category.name} color={expense.category.color} />
          </div>
          <div>
            <Link href={`/dashboard/expenses/${expense.id}`} className="font-semibold text-cream hover:underline">
              {expense.title}
            </Link>
            <p className="text-xs text-soft sm:hidden">{formatDateObj(expense.date)}</p>
          </div>
        </div>
      </td>
      {showOwner && <td className="px-3 py-3 text-sm text-soft">{expense.user.name}</td>}
      <td className="px-3 py-3 font-semibold tabular-nums">{formatPKR(expense.amount)}</td>
      <td className="px-3 py-3">
        <CategoryBadge name={expense.category.name} color={expense.category.color} />
      </td>
      <td className="hidden px-3 py-3 text-sm text-soft sm:table-cell">{formatDateObj(expense.date)}</td>
    </tr>
  );
}
