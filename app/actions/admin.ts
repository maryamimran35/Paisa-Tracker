"use server";
// Server Actions that only admins can run. requireAdmin() checks the role on the server.
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { text, type FormState } from "@/lib/form-state";
import { requireAdmin } from "@/lib/session";
import { categorySchema, flattenErrors, isObjectId } from "@/lib/validation";

export async function createCategoryAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const values = { name: text(formData, "name"), color: text(formData, "color") || "#f28c28" };
  const parsed = categorySchema.safeParse(values);
  if (!parsed.success) return { fieldErrors: flattenErrors(parsed.error), values };

  const exists = await prisma.category.findUnique({ where: { name: parsed.data.name } });
  if (exists) return { fieldErrors: { name: "A category with this name already exists" }, values };

  await prisma.category.create({ data: parsed.data });
  revalidatePath("/admin/categories");
  return { success: `Category "${parsed.data.name}" added.` };
}

export async function deleteCategoryAction(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id");
  if (!isObjectId(id)) return;
  const used = await prisma.expense.count({ where: { categoryId: id } });
  if (used === 0) await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
}

export async function deleteUserAction(formData: FormData) {
  const admin = await requireAdmin();
  const id = text(formData, "id");
  if (!isObjectId(id) || id === admin.id) return; // admins cannot delete themselves
  await prisma.user.delete({ where: { id } });
  revalidatePath("/admin", "layout");
}
