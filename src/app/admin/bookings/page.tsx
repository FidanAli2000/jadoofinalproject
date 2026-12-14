import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { BOOKING_STATUSES, type BookingStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { updateBookingStatusAction } from "@/app/actions/admin";
import { AdminTitle, Card, td, th } from "@/components/admin/ui";
import { StatusBadge } from "@/components/booking/status-badge";
import { StatusSelect } from "@/components/admin/status-select";
import { cn, formatDate, money } from "@/lib/format";

export const metadata = { title: "Bookings" };

export default async function AdminBookingsPage({ searchParams }: PageProps<"/admin/bookings">) {
  await requireAdmin();
  const sp = await searchParams;
  const filter = BOOKING_STATUSES.includes(sp.status as BookingStatus) ? (sp.status as BookingStatus) : undefined;

  const bookings = await db.query.bookings.findMany({
    where: filter ? eq(schema.bookings.status, filter) : undefined,
    orderBy: [desc(schema.bookings.createdAt)],
    with: {
      user: { columns: { name: true, email: true } },
      package: { columns: { title: true, slug: true } },
    },
  });

  return (
    <>
      <AdminTitle title="Bookings" description="Review new reservations and update their status." />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
        {[undefined, ...BOOKING_STATUSES].map((s) => (
          <Link
            key={s ?? "all"}
            href={s ? `/admin/bookings?status=${s}` : "/admin/bookings"}
            role="tab"
            aria-selected={filter === s}
            className={cn(
              "rounded-full px-4 py-1.5 text-[14px] font-semibold capitalize transition-colors",
              filter === s ? "bg-heading text-white" : "bg-white text-body ring-1 ring-line hover:text-heading",
            )}
          >
            {s ?? "All"}
          </Link>
        ))}
      </div>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>Reference</th>
              <th className={th}>Customer</th>
              <th className={th}>Trip</th>
              <th className={th}>Departure</th>
              <th className={th}>Pax</th>
              <th className={th}>Total</th>
              <th className={th}>Status</th>
              <th className={th}>Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className={td}>
                  {b.reference}
                  <span className="block text-[12px] text-muted">{formatDate(b.createdAt)}</span>
                </td>
                <td className={td}>
                  {b.contactName}
                  <span className="block text-[12px] text-muted">
                    {b.user.email} · {b.contactPhone}
                  </span>
                </td>
                <td className={td}>
                  <Link href={`/packages/${b.package.slug}`} className="hover:text-coral">
                    {b.package.title}
                  </Link>
                  {b.notes && <span className="block max-w-[220px] truncate text-[12px] text-muted">“{b.notes}”</span>}
                </td>
                <td className={td}>{formatDate(b.departureDate)}</td>
                <td className={td}>{b.travelers}</td>
                <td className={td}>{money(b.totalPrice)}</td>
                <td className={td}>
                  <StatusBadge status={b.status} />
                </td>
                <td className={td}>
                  <StatusSelect id={b.id} status={b.status} action={updateBookingStatusAction} />
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-body">
                  No bookings{filter ? ` with status “${filter}”` : ""}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </>
  );
}
