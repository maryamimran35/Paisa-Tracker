import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema, flattenErrors } from "@/lib/validation";

type RegisterResult =
  | { ok: true; user: { id: string; name: string; email: string } }
  | { ok: false; status: 400 | 409; error: string; fieldErrors: Record<string, string> };

// Shared by the register page (Server Action) and POST /api/auth/register.
export async function registerUser(input: unknown): Promise<RegisterResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, status: 400, error: "Invalid input", fieldErrors: flattenErrors(parsed.error) };
  }
  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const message = "An account with this email already exists";
    return { ok: false, status: 409, error: message, fieldErrors: { email: message } };
  }

  // Hash the password (12 salt rounds). We only ever store the hash.
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, passwordHash },
    select: { id: true, name: true, email: true },
  });
  return { ok: true, user };
}
