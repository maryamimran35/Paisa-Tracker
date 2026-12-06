// POST /api/auth/register: create a new account. Public.
import { NextResponse } from "next/server";
import { jsonError, readJson, serverError } from "@/lib/api";
import { registerUser } from "@/lib/users";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return jsonError(400, "Request body must be valid JSON");
  try {
    const result = await registerUser(body);
    if (!result.ok) return jsonError(result.status, result.error, result.fieldErrors);
    return NextResponse.json(result.user, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
