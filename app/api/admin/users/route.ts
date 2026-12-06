// GET /api/admin/users -> list all users (admin only). passwordHash is never selected.
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authorize, serverError } from "@/lib/api";

export async function GET() {
  const a = await authorize("ADMIN");
  if ("response" in a) return a.response;
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true, _count: { select: { expenses: true } } },
    });
    return NextResponse.json(users);
  } catch (error) {
    return serverError(error);
  }
}
