"use server";
// Server Actions: create, update and delete expenses from forms.
// Each one checks the session on the server. Hiding a button is NOT security.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { safeRedirect, text, type FormState } from "@/lib/form-state";
import { findExpenseForUser } from "@/lib/queries";
import { requireUser } from "@/lib/session";
import { expenseSchema, flattenErrors } from "@/lib/validation";

function readExpenseForm(formData: FormData) {
  return {
    title: text(formData, "title"),
    amount: text(formData, "amount"),
    date: text(formData, "date"),
    categoryId: text(formData, "categoryId"),
    note: text(formData, "note"),
    tagIds: formData.getAll("tagIds").filter((v): v is string => typeof v === "string"),
  };
}

export async function createExpenseAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const raw = readExpenseForm(formData);
  const parsed = expenseSchema.safeParse(raw);
  if (!parsed.success) return { fieldErrors: flattenErrors(parsed.error), values: raw };

  const { title, amount, date, note, categoryId, tagIds } = parsed.data;
  const category = await prisma.category.findUnique({ where: { id: categoryId } });
  if (!category) return { fieldErrors: { categoryId: "Category does not exist" }, values: raw };

  await prisma.expense.create({
    data: { title, amount, date, note, userId: user.id, categoryId, tags: { connect: tagIds.map((id) => ({ id })) } },
  });
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/expenses");
}

export async function updateExpenseAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const id = text(formData, "id");
  const raw = readExpenseForm(formData);

  // Ownership check: is this expense mine (or am I an admin)?
  const found = await findExpenseForUser(id, user);
  if (found.status !== "ok") return { error: "You cannot edit this expense.", values: raw };

  const parsed = expenseSchema.safeParse(raw);
  if (!parsed.success) return { fieldErrors: flattenErrors(parsed.error), values: raw };

  const { title, amount, date, note, categoryId, tagIds } = parsed.data;
  const category = await prisma.category.findUnique({ where: { id: categoryId } });
  if (!category) return { fieldErrors: { categoryId: "Category does not exist" }, values: raw };

  await prisma.expense.update({
    where: { id },
    data: { title, amount, date, note, categoryId, tags: { set: tagIds.map((tagId) => ({ id: tagId })) } },
  });
  revalidatePath("/dashboard", "layout");
  redirect(`/dashboard/expenses/${id}`);
}

export async function deleteExpenseAction(formData: FormData) {
  const user = await requireUser();
  const id = text(formData, "id");

  const found = await findExpenseForUser(id, user);
  if (found.status === "ok") {
    await prisma.expense.delete({ where: { id } });
    revalidatePath("/dashboard", "layout");
    revalidatePath("/admin", "layout");
  }
  redirect(safeRedirect(formData.get("redirectTo"), "/dashboard/expenses"));
}
