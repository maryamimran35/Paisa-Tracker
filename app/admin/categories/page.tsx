import type { Metadata } from "next";
import { createCategoryAction, deleteCategoryAction } from "@/app/actions/admin";
import Card from "@/components/Card";
import CategoryForm from "@/components/CategoryForm";
import CategoryIcon from "@/components/CategoryIcon";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = {
  title: "Manage categories",
  description: "Add and remove expense categories (admin only).",
};

export default async function AdminCategoriesPage() {
  await requireAdmin();
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, color: true, _count: { select: { expenses: true } } },
  });

  return (
    <div>
      <PageHeader title="Categories" subtitle="Used by every user when adding expenses." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="All categories">
          <ul className="divide-y divide-edge">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center gap-3 py-3">
                <CategoryIcon name={c.name} color={c.color} />
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-xs text-soft">{c._count.expenses} expenses</p>
                </div>
                {c._count.expenses === 0 && (
                  <form action={deleteCategoryAction} className="ml-auto">
                    <input type="hidden" name="id" value={c.id} />
                    <button className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700">Delete</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Add a category">
          <CategoryForm action={createCategoryAction} />
        </Card>
      </div>
    </div>
  );
}
