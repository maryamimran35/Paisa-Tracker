// Small calculation helpers for the dashboard charts.
import { isoDay, shortDate } from "@/lib/format";

const DAY = 86_400_000;

export type WeekTotal = { label: string; total: number };
export type CategoryTotal = { name: string; color: string; amount: number };

// Add up spending per week for the last N weeks, ending on the latest expense date.
export function weeklyTotals(expenses: { date: Date; amount: number }[], weeks = 8): WeekTotal[] {
  const latest = expenses.length ? Math.max(...expenses.map((e) => e.date.getTime())) : Date.now();
  const buckets: WeekTotal[] = Array.from({ length: weeks }, (_, i) => {
    const start = latest - (weeks - 1 - i) * 7 * DAY - 6 * DAY;
    return { label: shortDate(isoDay(new Date(start))), total: 0 };
  });
  for (const e of expenses) {
    const index = weeks - 1 - Math.floor((latest - e.date.getTime()) / (7 * DAY));
    if (index >= 0) buckets[index].total += e.amount;
  }
  return buckets;
}

export function categoryTotals(
  expenses: { amount: number; category: { name: string; color: string } }[],
): CategoryTotal[] {
  const map = new Map<string, CategoryTotal>();
  for (const e of expenses) {
    const row = map.get(e.category.name) ?? { name: e.category.name, color: e.category.color, amount: 0 };
    row.amount += e.amount;
    map.set(e.category.name, row);
  }
  return [...map.values()].sort((a, b) => b.amount - a.amount);
}

// The date N days ago (kept in a helper so pages stay "pure").
export function daysAgoDate(days: number): Date {
  return new Date(Date.now() - days * DAY);
}
