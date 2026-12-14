import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { AdminTitle, Card } from "@/components/admin/ui";
import { DestinationForm } from "@/components/admin/forms";
import { listDestinationImages } from "../../images";

export const metadata = { title: "Edit destination" };

export default async function EditDestinationPage({ params }: PageProps<"/admin/destinations/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [destination] = await db.select().from(schema.destinations).where(eq(schema.destinations.id, id));
  if (!destination) notFound();
  const images = await listDestinationImages();

  return (
    <>
      <AdminTitle title={`Edit ${destination.name}`} />
      <Card className="p-6 sm:p-8">
        <DestinationForm destination={destination} images={images} />
      </Card>
    </>
  );
}
