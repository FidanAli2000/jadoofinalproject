import { desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { deleteUserAction, updateUserRoleAction } from "@/app/actions/admin";
import { AdminTitle, Card, Notice, td, th } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";
import { ResetPasswordButton } from "@/components/admin/reset-password";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Users" };

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const users = await db
    .select({
      id: schema.users.id,
      name: schema.users.name,
      email: schema.users.email,
      role: schema.users.role,
      createdAt: schema.users.createdAt,
      bookings: sql<number>`count(${schema.bookings.id})`,
    })
    .from(schema.users)
    .leftJoin(schema.bookings, eq(schema.bookings.userId, schema.users.id))
    .groupBy(schema.users.id)
    .orderBy(desc(schema.users.createdAt));

  return (
    <>
      <AdminTitle title="Users" description="Registered travellers and administrators. Use the key icon to give someone a temporary password if they forget theirs." />
      {sp.deleted && <Notice>User deleted, along with their bookings and favorites.</Notice>}
      {sp.error === "self" && <Notice tone="error">You can&apos;t change or delete your own admin account here.</Notice>}
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>Name</th>
              <th className={th}>Email</th>
              <th className={th}>Joined</th>
              <th className={th}>Bookings</th>
              <th className={th}>Role</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => {
              const self = u.id === admin.id;
              return (
                <tr key={u.id}>
                  <td className={td}>
                    {u.name} {self && <span className="text-[12px] text-muted">(you)</span>}
                  </td>
                  <td className={td}>{u.email}</td>
                  <td className={td}>{formatDate(u.createdAt)}</td>
                  <td className={td}>{u.bookings}</td>
                  <td className={td}>
                    {self ? (
                      <span className="font-semibold capitalize">{u.role}</span>
                    ) : (
                      <form action={updateUserRoleAction} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={u.id} />
                        <input type="hidden" name="role" value={u.role === "admin" ? "user" : "admin"} />
                        <span className="font-semibold capitalize">{u.role}</span>
                        <button type="submit" className="rounded-[8px] px-2 py-1 text-[13px] font-semibold text-coral hover:bg-coral/10">
                          {u.role === "admin" ? "Make user" : "Make admin"}
                        </button>
                      </form>
                    )}
                  </td>
                  <td className={td}>
                    {!self && (
                      <div className="flex items-center justify-end gap-1">
                        <ResetPasswordButton id={u.id} name={u.name} />
                        <DeleteButton id={u.id} action={deleteUserAction} label={u.name} />
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}
