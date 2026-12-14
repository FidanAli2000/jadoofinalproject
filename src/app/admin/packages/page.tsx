import Link from "next/link";
import { asc } from "drizzle-orm";
import { Pencil, Plus } from "lucide-react";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { deletePackageAction } from "@/app/actions/admin";
import { AdminButtonLink, AdminTitle, Card, Notice, td, th } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";
import { money, todayIso } from "@/lib/format";

export const metadata = { title: "Packages" };

export default async function AdminPackagesPage({ searchParams }: PageProps<"/admin/packages">) {
  await requireAdmin();
  const sp = await searchParams;
  const packages = await db.query.packages.findMany({
    orderBy: [asc(schema.packages.title)],
    with: { destination: { columns: { name: true } }, category: { columns: { name: true } } },
  });
  const today = todayIso();

  return (
    <>
      <AdminTitle
        title="Packages"
        description="Bookable trips with prices, seats and departure dates."
        action={
          <AdminButtonLink href="/admin/packages/new">
            <Plus className="size-4" aria-hidden /> New package
          </AdminButtonLink>
        }
      />
      {sp.saved && <Notice>Package saved.</Notice>}
      {sp.deleted && <Notice>Package deleted.</Notice>}
      {sp.error === "has-bookings" && (
        <Notice tone="error">This package has bookings, so it can&apos;t be deleted. Untick “Bookable” to hide it instead.</Notice>
      )}
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[860px]">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>Package</th>
              <th className={th}>Destination</th>
              <th className={th}>Type</th>
              <th className={th}>Days</th>
              <th className={th}>Price</th>
              <th className={th}>Upcoming departures</th>
              <th className={th}>Status</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {packages.map((p) => (
              <tr key={p.id}>
                <td className={td}>
                  <Link href={`/packages/${p.slug}`} className="font-semibold hover:text-coral">
                    {p.title}
                  </Link>
                </td>
                <td className={td}>{p.destination.name}</td>
                <td className={td}>{p.category?.name ?? "—"}</td>
                <td className={td}>{p.durationDays}</td>
                <td className={td}>{money(p.price)}</td>
                <td className={td}>{p.departures.split(",").filter((d) => d > today).length}</td>
                <td className={td}>
                  {p.active ? (
                    <span className="rounded-full bg-teal/10 px-2.5 py-1 text-[12px] font-semibold text-teal">Bookable</span>
                  ) : (
                    <span className="rounded-full bg-surface px-2.5 py-1 text-[12px] font-semibold text-muted">Hidden</span>
                  )}
                </td>
                <td className={td}>
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/packages/${p.id}`}
                      aria-label={`Edit ${p.title}`}
                      className="grid size-9 place-items-center rounded-[8px] text-muted hover:bg-surface hover:text-heading"
                    >
                      <Pencil className="size-4" aria-hidden />
                    </Link>
                    <DeleteButton id={p.id} action={deletePackageAction} label={p.title} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
