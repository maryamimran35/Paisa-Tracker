import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/Card";
import LinkButton from "@/components/LinkButton";
import PageHeader from "@/components/PageHeader";
import SummaryCard from "@/components/SummaryCard";
import { formatDateObj, formatPKR } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = {
  title: "Admin dashboard",
  description: "Admin overview of users, expenses and categories.",
};

export default async function AdminPage() {
  await requireAdmin(); // second check, the proxy already checked once

  const [userCount, expenseCount, categoryCount, sum, newestUsers] = await Promise.all([
    prisma.user.count(),
    prisma.expense.count(),
    prisma.category.count(),
    prisma.expense.aggregate({ _sum: { amount: true } }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    }),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Admin dashboard" subtitle="Everything across all users." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard variant="pink" label="Users" value={String(userCount)} />
        <SummaryCard variant="purple" label="Expenses" value={String(expenseCount)} />
        <SummaryCard label="Total recorded" value={formatPKR(sum._sum.amount ?? 0)} />
        <SummaryCard label="Categories" value={String(categoryCount)} />
      </div>
      <div className="flex flex-wrap gap-3">
        <LinkButton href="/admin/users">Manage users</LinkButton>
        <LinkButton href="/admin/expenses" variant="secondary">All expenses</LinkButton>
        <LinkButton href="/admin/categories" variant="secondary">Categories</LinkButton>
      </div>
      <Card title="Newest users" action={<Link href="/admin/users" className="text-sm font-semibold text-accent hover:underline">View all</Link>}>
        <ul className="divide-y divide-edge">
          {newestUsers.map((u) => (
            <li key={u.id} className="flex items-center justify-between py-3 text-sm">
              <span>
                <span className="font-semibold">{u.name}</span> <span className="text-soft">{u.email}</span>
              </span>
              <span className="text-soft">{u.role} · {formatDateObj(u.createdAt)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
