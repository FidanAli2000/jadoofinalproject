import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { AdminTitle, Card } from "@/components/admin/ui";
import { PackageForm } from "@/components/admin/forms";

export const metadata = { title: "Edit package" };

export default async function EditPackagePage({ params }: PageProps<"/admin/packages/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [[pkg], destinations, categories] = await Promise.all([
    db.select().from(schema.packages).where(eq(schema.packages.id, id)),
    db.select({ id: schema.destinations.id, name: schema.destinations.name }).from(schema.destinations).orderBy(asc(schema.destinations.name)),
    db.select().from(schema.categories).orderBy(asc(schema.categories.name)),
  ]);
  if (!pkg) notFound();

  return (
    <>
      <AdminTitle title={`Edit ${pkg.title}`} />
      <Card className="p-6 sm:p-8">
        <PackageForm pkg={pkg} destinations={destinations} categories={categories} />
      </Card>
    </>
  );
}
