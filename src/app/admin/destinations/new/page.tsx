import { requireAdmin } from "@/lib/auth";
import { AdminTitle, Card } from "@/components/admin/ui";
import { DestinationForm } from "@/components/admin/forms";
import { listDestinationImages } from "../../images";

export const metadata = { title: "New destination" };

export default async function NewDestinationPage() {
  await requireAdmin();
  const images = await listDestinationImages();
  return (
    <>
      <AdminTitle title="New destination" />
      <Card className="p-6 sm:p-8">
        <DestinationForm images={images} />
      </Card>
    </>
  );
}
