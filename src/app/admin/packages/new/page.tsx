import { asc } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { AdminTitle, Card } from "@/components/admin/ui";
import { PackageForm } from "@/components/admin/forms";

export const metadata = { title: "New package" };

export default async function NewPackagePage() {
  await requireAdmin();
  const [destinations, categories] = await Promise.all([
    db.select({ id: schema.destinations.id, name: schema.destinations.name }).from(schema.destinations).orderBy(asc(schema.destinations.name)),
    db.select().from(schema.categories).orderBy(asc(schema.categories.name)),
  ]);
  return (
    <>
      <AdminTitle title="New package" />
      <Card className="p-6 sm:p-8">
        <PackageForm destinations={destinations} categories={categories} />
      </Card>
    </>
  );
}
