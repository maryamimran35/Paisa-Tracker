// DELETE /api/admin/users/:id -> delete a user and their expenses (admin only)
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authorize, jsonError, serverError } from "@/lib/api";
import { isObjectId } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

export async function DELETE(_req: Request, { params }: Context) {
  const a = await authorize("ADMIN");
  if ("response" in a) return a.response;
  const { id } = await params;
  if (!isObjectId(id)) return jsonError(404, "User not found");
  if (id === a.user.id) return jsonError(400, "You cannot delete your own account");

  try {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return jsonError(404, "User not found");
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ message: "User deleted" });
  } catch (error) {
    return serverError(error);
  }
}
