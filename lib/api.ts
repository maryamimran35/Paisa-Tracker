// Helpers for Route Handlers (the files in app/api/).
import { NextResponse } from "next/server";
import { auth } from "@/auth";

// Every error uses the same JSON shape: { "error": "message" }
export function jsonError(status: number, message: string, details?: Record<string, string>) {
  return NextResponse.json(details ? { error: message, details } : { error: message }, { status });
}

export function serverError(error: unknown) {
  console.error(error); // visible only in the server terminal, never sent to the user
  return jsonError(500, "Something went wrong on the server");
}

export type ApiUser = { id: string; role: "USER" | "ADMIN"; name: string };

// Check the session. 401 = not logged in, 403 = logged in but not allowed.
export async function authorize(
  role?: "ADMIN",
): Promise<{ user: ApiUser } | { response: NextResponse }> {
  const session = await auth();
  const user = session?.user;
  if (!user?.id) return { response: jsonError(401, "You must be logged in") };
  if (role && user.role !== role) {
    return { response: jsonError(403, "You do not have permission to do this") };
  }
  return { user: { id: user.id, role: user.role, name: user.name ?? "" } };
}

export async function readJson(req: Request): Promise<unknown | null> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
