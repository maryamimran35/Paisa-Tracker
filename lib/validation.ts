// All input is checked with zod before it touches the database.
import { z, type ZodError } from "zod";

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");
export const isObjectId = (value: string) => /^[a-f\d]{24}$/i.test(value);

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name is too long"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password is too long")
    .regex(/[A-Za-z]/, "Password must contain a letter")
    .regex(/\d/, "Password must contain a number"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

const endOfToday = () => {
  const d = new Date();
  d.setUTCHours(23, 59, 59, 999);
  return d;
};

export const expenseSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(100, "Title is too long"),
  amount: z.coerce
    .number({ invalid_type_error: "Amount must be a number" })
    .int("Amount must be a whole number")
    .positive("Amount must be greater than 0")
    .max(100_000_000, "Amount is too large"),
  date: z.coerce
    .date({ errorMap: () => ({ message: "Choose a valid date" }) })
    .refine((d) => d <= endOfToday(), "Date cannot be in the future"),
  categoryId: z.string().regex(/^[a-f\d]{24}$/i, "Choose a category"),
  note: z.string().trim().max(500, "Note is too long").optional().default(""),
  tagIds: z.array(objectId).optional().default([]),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(30, "Name is too long"),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Colour must look like #f28c28")
    .optional()
    .default("#f28c28"),
});

export const budgetSchema = z.object({
  categoryId: z.string().regex(/^[a-f\d]{24}$/i, "Choose a category"),
  month: z.string().regex(/^\d{4}-\d{2}$/, "Month must look like 2026-12"),
  limit: z.coerce
    .number({ invalid_type_error: "Limit must be a number" })
    .int("Limit must be a whole number")
    .positive("Limit must be greater than 0")
    .max(100_000_000, "Limit is too large"),
});

// Turn a zod error into { fieldName: "first message" }
export function flattenErrors(error: ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!result[key]) result[key] = issue.message;
  }
  return result;
}
