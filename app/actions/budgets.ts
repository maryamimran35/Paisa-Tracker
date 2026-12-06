"use server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { text } from "@/lib/form-state";
import { requireUser } from "@/lib/session";
import { budgetSchema } from "@/lib/validation";

// Set (or change) my monthly budget for one category.
export async function setBudgetAction(formData: FormData) {
  const user = await requireUser();
  const parsed = budgetSchema.safeParse({
    categoryId: text(formData, "categoryId"),
    month: text(formData, "month"),
    limit: text(formData, "limit"),
  });
  if (!parsed.success) return;

  const { categoryId, month, limit } = parsed.data;
  await prisma.budget.upsert({
    where: { userId_categoryId_month: { userId: user.id, categoryId, month } },
    update: { limit },
    create: { userId: user.id, categoryId, month, limit },
  });
  revalidatePath("/dashboard/categories");
}
