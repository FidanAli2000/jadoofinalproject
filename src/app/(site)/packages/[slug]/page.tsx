import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, MapPin, Tag } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { BookingForm } from "@/components/booking/booking-form";
import { getCurrentUser } from "@/lib/auth";
import { getPackageBySlug } from "@/lib/data";
import { money } from "@/lib/format";

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Trip not found" };
  return {
    title: pkg.title,
    description: pkg.description,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: { title: `${pkg.title} · Jadoo`, description: pkg.description, images: [pkg.destination.image] },
  };
}

export default async function PackagePage({ params, searchParams }: PageProps<"/packages/[slug]">) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const pkg = await getPackageBySlug(slug);
  if (!pkg || !pkg.active) notFound();
  const user = await getCurrentUser();
  const includes = pkg.includes.split(";").filter(Boolean);
  const preselected = typeof sp.date === "string" ? sp.date : undefined;

  return (
    <>
      <PageHeader
        eyebrow={pkg.destination.name}
        title={pkg.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: pkg.destination.name, href: `/destinations/${pkg.destination.slug}` },
          { label: pkg.title },
        ]}
      />

      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_minmax(0,440px)]">
          <div>
            <div className="relative h-[320px] overflow-hidden rounded-[24px] shadow-card-strong sm:h-[400px]">
              <Image
                src={pkg.destination.image}
                alt={pkg.destination.name}
                fill
                priority
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            <ul className="mt-6 flex flex-wrap gap-3 text-[14px] font-semibold text-heading">
              <li className="flex items-center gap-1.5 rounded-full bg-peach px-4 py-2">
                <Clock className="size-4 text-coral" aria-hidden /> {pkg.durationDays} days
              </li>
              <li className="flex items-center gap-1.5 rounded-full bg-peach px-4 py-2">
                <MapPin className="size-4 text-coral" aria-hidden /> {pkg.destination.country}
              </li>
              {pkg.category && (
                <li>
                  <Link
                    href={`/destinations?category=${pkg.category.slug}`}
                    className="flex items-center gap-1.5 rounded-full bg-peach px-4 py-2 hover:bg-coral hover:text-white"
                  >
                    <Tag className="size-4" aria-hidden /> {pkg.category.name}
                  </Link>
                </li>
              )}
            </ul>
            <p className="mt-6 text-[17px] leading-[30px] text-body">{pkg.description}</p>

            <h2 className="mt-10 font-volkhov text-[26px] font-bold text-heading">What&apos;s included</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-[14px] bg-white p-4 shadow-card ring-1 ring-black/[0.03]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal/10">
                    <Check className="size-4 text-teal" aria-hidden />
                  </span>
                  <span className="text-[15px] font-medium text-body">{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-volkhov text-[26px] font-bold text-heading">Departures</h2>
            <div className="mt-4 overflow-x-auto rounded-[14px] bg-white shadow-card ring-1 ring-black/[0.03]">
              <table className="w-full min-w-[420px] text-left text-[15px]">
                <thead className="border-b border-line text-[13px] text-muted">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Departure</th>
                    <th className="px-5 py-3 font-semibold">Seats left</th>
                    <th className="px-5 py-3 font-semibold">Price / traveller</th>
                  </tr>
                </thead>
                <tbody>
                  {pkg.upcoming.map((d) => (
                    <tr key={d.date} className="border-b border-line/70 last:border-0">
                      <td className="px-5 py-3 font-medium text-heading">
                        {new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${d.date}T00:00:00Z`))}
                      </td>
                      <td className={`px-5 py-3 font-medium ${d.seatsLeft === 0 ? "text-coral" : d.seatsLeft <= 5 ? "text-orange" : "text-body"}`}>
                        {d.seatsLeft === 0 ? "Sold out" : `${d.seatsLeft} of ${pkg.seatsPerDeparture}`}
                      </td>
                      <td className="px-5 py-3 font-medium text-body">{money(pkg.price)}</td>
                    </tr>
                  ))}
                  {pkg.upcoming.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-5 py-6 text-center text-body">
                        No upcoming departures right now.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-[26px] bg-white p-6 shadow-card-strong ring-1 ring-black/[0.03] sm:p-8">
              <p className="text-[14px] text-muted">
                From <span className="text-[28px] font-semibold text-heading">{money(pkg.price)}</span> per traveller
              </p>
              <h2 className="mt-4 text-[20px] font-semibold text-heading">Book this trip</h2>
              {user ? (
                <BookingForm
                  packageId={pkg.id}
                  price={pkg.price}
                  departures={pkg.upcoming}
                  defaultName={user.name}
                  defaultPhone={user.phone ?? ""}
                  preselectedDate={preselected}
                />
              ) : (
                <div className="mt-4 space-y-4">
                  <p className="text-[15px] leading-[26px] text-body">
                    Sign in to reserve seats. Your booking history and favorites are saved to your account.
                  </p>
                  <div className="flex gap-3">
                    <Link
                      href={`/login?next=/packages/${pkg.slug}`}
                      className="flex h-12 flex-1 items-center justify-center rounded-[10px] bg-yellow font-google-sans text-[17px] font-medium text-white hover:bg-[#e09a00]"
                    >
                      Login to book
                    </Link>
                    <Link
                      href={`/register?next=/packages/${pkg.slug}`}
                      className="flex h-12 flex-1 items-center justify-center rounded-[10px] border border-ink font-google-sans text-[17px] font-medium text-ink hover:bg-ink hover:text-white"
                    >
                      Sign up
                    </Link>
                  </div>
                </div>
              )}
              <p className="mt-6 border-t border-line pt-4 text-[13px] leading-[20px] text-muted">
                Bookings are created as <strong className="text-heading">pending</strong>. Our team confirms the seats and
                contacts you to arrange payment. No payment is taken online.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
