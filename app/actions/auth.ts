"use server";
// Server Actions for register, login and logout.
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { safeRedirect, text, type FormState } from "@/lib/form-state";
import { registerUser } from "@/lib/users";
import { flattenErrors, loginSchema } from "@/lib/validation";

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = { email: text(formData, "email") };
  const parsed = loginSchema.safeParse({ email: values.email, password: text(formData, "password") });
  if (!parsed.success) return { fieldErrors: flattenErrors(parsed.error), values };

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: safeRedirect(formData.get("callbackUrl")), // back to the page they wanted
    });
  } catch (error) {
    if (error instanceof AuthError) return { error: "Wrong email or password.", values };
    throw error; // a successful login "throws" a redirect, so we must rethrow it
  }
  return {};
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = { name: text(formData, "name"), email: text(formData, "email") };
  const result = await registerUser({ ...values, password: text(formData, "password") });
  if (!result.ok) return { fieldErrors: result.fieldErrors, values };

  // Log the new user in straight away.
  await signIn("credentials", {
    email: result.user.email,
    password: text(formData, "password"),
    redirectTo: "/dashboard",
  });
  return {};
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" }); // ends the session and goes to the home page
}
