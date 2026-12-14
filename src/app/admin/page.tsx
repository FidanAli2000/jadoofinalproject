import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import type { SQLiteTable } from "drizzle-orm/sqlite-core";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { AdminTitle, Card, td, th } from "@/components/admin/ui";
import { StatusBadge } from "@/components/booking/status-badge";
import { formatDate, money } from "@/lib/format";

export const metadata = { title: "Dashboard" };

async function count(table: SQLiteTable) {
  const [row] = await db.select({ n: sql<number>`count(*)` }).from(table);
  return Number(row.n);
}

export default async function AdminDashboard() {
  await requireAdmin();
  const [users, destinations, packages, subscribers, byStatus, revenue, recent] = await Promise.all([
    count(schema.users),
    count(schema.destinations),
    count(schema.packages),
    count(schema.subscribers),
    db
      .select({ status: schema.bookings.status, n: sql<number>`count(*)` })
      .from(schema.bookings)
      .groupBy(schema.bookings.status),
    db
      .select({ total: sql<number>`coalesce(sum(${schema.bookings.totalPrice}), 0)` })
      .from(schema.bookings)
      .where(eq(schema.bookings.status, "confirmed")),
    db.query.bookings.findMany({
      orderBy: [desc(schema.bookings.createdAt)],
      limit: 6,
      with: { user: { columns: { name: true, email: true } }, package: { columns: { title: true } } },
    }),
  ]);

  const statusCount = (s: string) => Number(byStatus.find((b) => b.status === s)?.n ?? 0);
  const stats = [
    { label: "Pending bookings", value: statusCount("pending"), href: "/admin/bookings?status=pending" },
    { label: "Confirmed bookings", value: statusCount("confirmed"), href: "/admin/bookings?status=confirmed" },
    { label: "Confirmed value", value: money(Number(revenue[0]?.total ?? 0)), href: "/admin/bookings" },
    { label: "Users", value: users, href: "/admin/users" },
    { label: "Destinations", value: destinations, href: "/admin/destinations" },
    { label: "Packages", value: packages, href: "/admin/packages" },
    { label: "Newsletter subscribers", value: subscribers },
  ];

  return (
    <>
      <AdminTitle title="Dashboard" description="An overview of bookings and content." />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const body = (
            <>
              <span className="text-[13px] font-semibold text-muted">{s.label}</span>
              <span className="mt-2 block text-[28px] font-semibold text-heading">{s.value}</span>
            </>
          );
          return (
            <li key={s.label}>
              <Card className="h-full p-5 transition-shadow hover:shadow-card-strong">
                {s.href ? (
                  <Link href={s.href} className="block">
                    {body}
                  </Link>
                ) : (
                  body
                )}
              </Card>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-12 mb-4 text-[20px] font-semibold text-heading">Latest bookings</h2>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>Reference</th>
              <th className={th}>Customer</th>
              <th className={th}>Trip</th>
              <th className={th}>Departure</th>
              <th className={th}>Total</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {recent.map((b) => (
              <tr key={b.id}>
                <td className={td}>{b.reference}</td>
                <td className={td}>
                  {b.user.name}
                  <span className="block text-[12px] text-muted">{b.user.email}</span>
                </td>
                <td className={td}>{b.package.title}</td>
                <td className={td}>{formatDate(b.departureDate)}</td>
                <td className={td}>{money(b.totalPrice)}</td>
                <td className={td}>
                  <StatusBadge status={b.status} />
                </td>
              </tr>
            ))}
            {recent.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-body">
                  No bookings yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </>
  );
}
