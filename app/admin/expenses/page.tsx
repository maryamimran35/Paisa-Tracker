import type { Metadata } from "next";
import Card from "@/components/Card";
import ExpenseTable from "@/components/ExpenseTable";
import FilterForm from "@/components/FilterForm";
import PageHeader from "@/components/PageHeader";
import Pagination from "@/components/Pagination";
import { prisma } from "@/lib/prisma";
import { listExpenses } from "@/lib/queries";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = {
  title: "All expenses",
  description: "Every expense from every user (admin only).",
};

type SearchParams = Promise<{ q?: string; category?: string; month?: string; sort?: string; page?: string }>;

export default async function AdminExpensesPage({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  const values = { q: sp.q ?? "", category: sp.category ?? "", month: sp.month ?? "", sort: sp.sort ?? "newest" };
  const page = Math.max(1, Number(sp.page) || 1);

  const [categories, result] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    // No userId filter here: admins see everyone's expenses.
    listExpenses({ q: values.q, categoryId: values.category, month: values.month, sort: values.sort, page, limit: 10 }),
  ]);

  return (
    <div>
      <PageHeader title="All expenses" subtitle={`${result.total} expenses from all users`} />
      <Card>
        <FilterForm categories={categories} values={values} resetHref="/admin/expenses" />
        <ExpenseTable expenses={result.data} showOwner />
        <Pagination page={page} totalPages={result.totalPages} basePath="/admin/expenses" params={values} />
      </Card>
    </div>
  );
}
