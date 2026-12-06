// Shared database queries. Used by pages AND API routes so the logic lives in one place.
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isObjectId } from "@/lib/validation";

// "select" chooses exactly which fields are returned.
// That is how we make sure passwordHash is never sent to the browser.
export const expenseSelect = {
  id: true,
  title: true,
  amount: true,
  date: true,
  note: true,
  userId: true,
  createdAt: true,
  category: { select: { id: true, name: true, color: true } },
  tags: { select: { id: true, name: true } },
  user: { select: { id: true, name: true } },
} satisfies Prisma.ExpenseSelect;

export type ExpenseRow = Prisma.ExpenseGetPayload<{ select: typeof expenseSelect }>;

export function buildExpenseWhere(filters: {
  userId?: string;
  q?: string;
  categoryId?: string;
  month?: string;
}): Prisma.ExpenseWhereInput {
  const where: Prisma.ExpenseWhereInput = {};
  if (filters.userId) where.userId = filters.userId;
  if (filters.q?.trim()) where.title = { contains: filters.q.trim(), mode: "insensitive" };
  if (filters.categoryId && isObjectId(filters.categoryId)) where.categoryId = filters.categoryId;
  if (filters.month && /^\d{4}-\d{2}$/.test(filters.month)) {
    const [y, m] = filters.month.split("-").map(Number);
    where.date = { gte: new Date(Date.UTC(y, m - 1, 1)), lt: new Date(Date.UTC(y, m, 1)) };
  }
  return where;
}

export function orderByFor(sort?: string | null): Prisma.ExpenseOrderByWithRelationInput {
  if (sort === "oldest") return { date: "asc" };
  if (sort === "highest") return { amount: "desc" };
  if (sort === "lowest") return { amount: "asc" };
  return { date: "desc" }; // newest first
}

export async function listExpenses(options: {
  userId?: string;
  q?: string;
  categoryId?: string;
  month?: string;
  sort?: string | null;
  page: number;
  limit: number;
}) {
  const where = buildExpenseWhere(options);
  const [total, data] = await Promise.all([
    prisma.expense.count({ where }),
    prisma.expense.findMany({
      where,
      orderBy: orderByFor(options.sort),
      skip: (options.page - 1) * options.limit,
      take: options.limit,
      select: expenseSelect,
    }),
  ]);
  return { data, total, totalPages: Math.max(1, Math.ceil(total / options.limit)) };
}

// OWNERSHIP CHECK: a normal user can only touch their own expense. Admins can touch any.
export type ExpenseLookup =
  | { status: "ok"; expense: ExpenseRow }
  | { status: "not_found" }
  | { status: "forbidden" };

export async function findExpenseForUser(
  id: string,
  user: { id: string; role: "USER" | "ADMIN" },
): Promise<ExpenseLookup> {
  if (!isObjectId(id)) return { status: "not_found" };
  const expense = await prisma.expense.findUnique({ where: { id }, select: expenseSelect });
  if (!expense) return { status: "not_found" };
  if (expense.userId !== user.id && user.role !== "ADMIN") return { status: "forbidden" };
  return { status: "ok", expense };
}
