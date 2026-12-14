import Image from "next/image";
import Link from "next/link";
import { asc, eq, sql } from "drizzle-orm";
import { Pencil, Plus, Star } from "lucide-react";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { deleteDestinationAction } from "@/app/actions/admin";
import { AdminButtonLink, AdminTitle, Card, Notice, td, th } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Destinations" };

export default async function AdminDestinationsPage({ searchParams }: PageProps<"/admin/destinations">) {
  await requireAdmin();
  const sp = await searchParams;
  const rows = await db
    .select({ d: schema.destinations, packages: sql<number>`count(${schema.packages.id})` })
    .from(schema.destinations)
    .leftJoin(schema.packages, eq(schema.packages.destinationId, schema.destinations.id))
    .groupBy(schema.destinations.id)
    .orderBy(asc(schema.destinations.sortOrder));

  return (
    <>
      <AdminTitle
        title="Destinations"
        description="Places shown on the site. Featured ones appear in “Top Destinations”."
        action={
          <AdminButtonLink href="/admin/destinations/new">
            <Plus className="size-4" aria-hidden /> New destination
          </AdminButtonLink>
        }
      />
      {sp.saved && <Notice>Destination saved.</Notice>}
      {sp.deleted && <Notice>Destination deleted.</Notice>}
      {sp.error === "has-bookings" && (
        <Notice tone="error">This destination has bookings, so it can&apos;t be deleted. Deactivate its packages instead.</Notice>
      )}
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-line">
            <tr>
              <th className={th}>Destination</th>
              <th className={th}>Country</th>
              <th className={th}>Packages</th>
              <th className={th}>Rating</th>
              <th className={th}>Featured</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(({ d, packages }) => (
              <tr key={d.id}>
                <td className={td}>
                  <div className="flex items-center gap-3">
                    <span className="relative block size-12 overflow-hidden rounded-[10px]">
                      <Image src={d.image} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <Link href={`/destinations/${d.slug}`} className="font-semibold hover:text-coral">
                      {d.name}
                    </Link>
                  </div>
                </td>
                <td className={td}>{d.country}</td>
                <td className={td}>{packages}</td>
                <td className={td}>
                  <span className="flex items-center gap-1">
                    <Star className="size-4 fill-yellow text-yellow" aria-hidden /> {d.rating.toFixed(1)}
                  </span>
                </td>
                <td className={td}>{d.featured ? "Yes" : "—"}</td>
                <td className={td}>
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/destinations/${d.id}`}
                      aria-label={`Edit ${d.name}`}
                      className="grid size-9 place-items-center rounded-[8px] text-muted hover:bg-surface hover:text-heading"
                    >
                      <Pencil className="size-4" aria-hidden />
                    </Link>
                    <DeleteButton id={d.id} action={deleteDestinationAction} label={d.name} />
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
