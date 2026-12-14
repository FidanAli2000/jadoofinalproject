import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/booking/status-badge";
import { CancelBookingButton } from "@/components/booking/cancel-button";
import { requireUser } from "@/lib/auth";
import { getUserBooking } from "@/lib/data";
import { dateRange, formatDate, money, todayIso } from "@/lib/format";

export const metadata: Metadata = { title: "Booking details", robots: { index: false } };

export default async function BookingDetailPage({ params, searchParams }: PageProps<"/bookings/[id]">) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const user = await requireUser(`/bookings/${id}`);
  const booking = await getUserBooking(user.id, id);
  if (!booking) notFound();

  const pkg = booking.package;
  const canCancel =
    (booking.status === "pending" || booking.status === "confirmed") && booking.departureDate > todayIso();

  const rows: [string, string][] = [
    ["Booking reference", booking.reference],
    ["Trip", pkg.title],
    ["Destination", pkg.destination.name],
    ["Travel dates", `${dateRange(booking.departureDate, pkg.durationDays)} ${booking.departureDate.slice(0, 4)}`],
    ["Travellers", String(booking.travelers)],
    ["Lead traveller", booking.contactName],
    ["Phone", booking.contactPhone],
    ["Price per traveller", money(booking.unitPrice)],
    ["Booked on", formatDate(booking.createdAt, { dateStyle: "long" })],
  ];

  return (
    <>
      <PageHeader
        eyebrow="Booking"
        title={pkg.title}
        crumbs={[{ label: "Home", href: "/" }, { label: "My bookings", href: "/bookings" }, { label: booking.reference }]}
      />
      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        {sp.created && (
          <p
            role="status"
            className="animate-fade-up mt-8 flex items-start gap-3 rounded-[14px] bg-teal/10 px-5 py-4 text-[15px] font-medium text-teal"
          >
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
            Your seats are reserved. We&apos;ll review the booking and contact you on {booking.contactPhone} to confirm and
            arrange payment.
          </p>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <section className="rounded-[24px] bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold text-heading">Trip details</h2>
              <StatusBadge status={booking.status} />
            </div>
            <dl className="mt-6 divide-y divide-line">
              {rows.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                  <dt className="text-[14px] text-muted">{k}</dt>
                  <dd className="text-[15px] font-medium text-heading">{v}</dd>
                </div>
              ))}
              {booking.notes && (
                <div className="flex flex-col gap-1 py-3">
                  <dt className="text-[14px] text-muted">Notes</dt>
                  <dd className="text-[15px] text-heading">{booking.notes}</dd>
                </div>
              )}
              <div className="flex items-center justify-between pt-4">
                <dt className="text-[16px] font-semibold text-heading">Total</dt>
                <dd className="text-[26px] font-semibold text-heading">{money(booking.totalPrice)}</dd>
              </div>
            </dl>
          </section>

          <aside className="space-y-5">
            <div className="relative h-56 overflow-hidden rounded-[24px] shadow-card">
              <Image src={pkg.destination.image} alt={pkg.destination.name} fill sizes="380px" className="object-cover" />
            </div>
            <Link
              href={`/packages/${pkg.slug}`}
              className="flex h-12 items-center justify-center rounded-[10px] border border-ink font-google-sans text-[17px] font-medium text-ink hover:bg-ink hover:text-white"
            >
              View trip page
            </Link>
            {canCancel && <CancelBookingButton bookingId={booking.id} />}
            <p className="text-[13px] leading-[20px] text-muted">
              Status guide: <strong>Pending</strong> means we&apos;re checking seats; <strong>Confirmed</strong> means your
              place is secured; cancelled bookings release their seats immediately.
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
