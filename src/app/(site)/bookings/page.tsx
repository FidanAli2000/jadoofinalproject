import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Luggage } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/booking/status-badge";
import { requireUser } from "@/lib/auth";
import { getUserBookings } from "@/lib/data";
import { formatDate, money, todayIso } from "@/lib/format";

export const metadata: Metadata = { title: "My bookings", robots: { index: false } };

type UserBookings = Awaited<ReturnType<typeof getUserBookings>>;

function BookingList({ items }: { items: UserBookings }) {
  return (
    <ul className="mt-5 space-y-4">
      {items.map((b) => (
        <li key={b.id}>
          <Link
            href={`/bookings/${b.id}`}
            className="group flex flex-col gap-4 rounded-[20px] bg-white p-4 shadow-card ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-card-strong sm:flex-row sm:items-center"
          >
            <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-[14px] sm:h-24 sm:w-32">
              <Image src={b.package.destination.image} alt="" fill sizes="128px" className="object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[18px] font-semibold text-heading group-hover:text-coral">{b.package.title}</h3>
                <StatusBadge status={b.status} />
              </div>
              <p className="mt-1 text-[14px] font-medium text-body">
                {b.package.destination.name} · Departs {formatDate(b.departureDate)} · {b.travelers}{" "}
                {b.travelers === 1 ? "traveller" : "travellers"}
              </p>
              <p className="mt-1 text-[13px] text-muted">Ref. {b.reference}</p>
            </div>
            <p className="text-[20px] font-semibold text-heading sm:text-right">{money(b.totalPrice)}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default async function BookingsPage() {
  const user = await requireUser("/bookings");
  const bookings = await getUserBookings(user.id);
  const today = todayIso();
  const upcoming = bookings.filter((b) => b.departureDate >= today && b.status !== "cancelled");
  const past = bookings.filter((b) => !upcoming.includes(b));

  return (
    <>
      <PageHeader
        eyebrow="Your trips"
        title="My bookings"
        crumbs={[{ label: "Home", href: "/" }, { label: "My bookings" }]}
      />
      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        {bookings.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-[24px] border border-dashed border-line px-6 py-16 text-center">
            <Luggage className="size-10 text-coral" aria-hidden />
            <h2 className="mt-4 text-[20px] font-semibold text-heading">Plan your first trip</h2>
            <p className="mt-2 max-w-md text-[15px] text-body">
              When you reserve a trip it appears here with its status and booking reference.
            </p>
            <Link
              href="/destinations"
              className="mt-6 flex h-12 items-center rounded-[10px] bg-yellow px-6 font-google-sans text-[17px] font-medium text-white hover:bg-[#e09a00]"
            >
              Explore destinations
            </Link>
          </div>
        ) : (
          <>
            <section aria-labelledby="upcoming" className="mt-10">
              <h2 id="upcoming" className="text-[20px] font-semibold text-heading">
                Upcoming ({upcoming.length})
              </h2>
              {upcoming.length ? <BookingList items={upcoming} /> : <p className="mt-3 text-body">No upcoming trips.</p>}
            </section>
            {past.length > 0 && (
              <section aria-labelledby="history" className="mt-12">
                <h2 id="history" className="text-[20px] font-semibold text-heading">
                  Past and cancelled ({past.length})
                </h2>
                <BookingList items={past} />
              </section>
            )}
          </>
        )}
      </div>
    </>
  );
}
