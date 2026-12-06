import type { Metadata } from "next";
import { deleteUserAction } from "@/app/actions/admin";
import Card from "@/components/Card";
import PageHeader from "@/components/PageHeader";
import { formatDateObj } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = {
  title: "Manage users",
  description: "See and remove users (admin only).",
};

export default async function AdminUsersPage() {
  const admin = await requireAdmin();
  // "select" keeps passwordHash out of the data completely.
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, role: true, createdAt: true, _count: { select: { expenses: true } } },
  });

  return (
    <div>
      <PageHeader title="Users" subtitle={`${users.length} accounts`} />
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-panel-2 text-xs uppercase tracking-wide text-soft">
                <th className="rounded-l-lg px-3 py-2.5">Name</th>
                <th className="px-3 py-2.5">Email</th>
                <th className="px-3 py-2.5">Role</th>
                <th className="px-3 py-2.5">Expenses</th>
                <th className="px-3 py-2.5">Joined</th>
                <th className="rounded-r-lg px-3 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-edge/60 last:border-0">
                  <td className="px-3 py-3 font-semibold">{u.name}</td>
                  <td className="px-3 py-3 text-soft">{u.email}</td>
                  <td className="px-3 py-3">{u.role}</td>
                  <td className="px-3 py-3">{u._count.expenses}</td>
                  <td className="px-3 py-3 text-soft">{formatDateObj(u.createdAt)}</td>
                  <td className="px-3 py-3 text-right">
                    {u.id !== admin.id && (
                      <form action={deleteUserAction}>
                        <input type="hidden" name="id" value={u.id} />
                        <button className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700">Delete</button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
