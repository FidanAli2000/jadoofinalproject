import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Heart, Luggage, PartyPopper } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { AvatarUploader } from "@/components/auth/avatar-uploader";
import { ChangePasswordForm, ProfileForm } from "@/components/auth/profile-forms";
import { StatusBadge } from "@/components/booking/status-badge";
import { requireUser } from "@/lib/auth";
import { getFavoriteIds, getUserBookings } from "@/lib/data";
import { formatDate, todayIso } from "@/lib/format";
import { db, schema } from "@/db";
import { eq } from "drizzle-orm";

export const metadata: Metadata = { title: "My profile", robots: { index: false } };

export default async function ProfilePage({ searchParams }: PageProps<"/profile">) {
  const user = await requireUser("/profile");
  const sp = await searchParams;
  const [bookings, favs, [account]] = await Promise.all([
    getUserBookings(user.id),
    getFavoriteIds(user.id),
    db.select({ createdAt: schema.users.createdAt }).from(schema.users).where(eq(schema.users.id, user.id)),
  ]);
  const today = todayIso();
  const active = bookings.filter((b) => b.status === "pending" || b.status === "confirmed");
  const nextTrip = active.filter((b) => b.departureDate >= today).sort((a, b) => a.departureDate.localeCompare(b.departureDate))[0];

  return (
    <>
      <PageHeader
        eyebrow="My account"
        title="My profile"
        crumbs={[{ label: "Home", href: "/" }, { label: "My profile" }]}
      />
      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        {sp.welcome && (
          <p
            role="status"
            className="animate-fade-up mt-8 flex items-start gap-3 rounded-[14px] bg-teal/10 px-5 py-4 text-[15px] font-medium text-teal"
          >
            <PartyPopper className="mt-0.5 size-5 shrink-0" aria-hidden />
            Welcome to Jadoo, {user.name.split(" ")[0]}! Your account is ready. Add a photo, then find your first trip.
          </p>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-5">
            <section className="rounded-[24px] bg-white p-7 shadow-card ring-1 ring-black/[0.03]" aria-label="Account summary">
              <AvatarUploader name={user.name} avatar={user.avatar} />
              <div className="mt-5 text-center">
                <h2 className="text-[20px] font-semibold text-heading">{user.name}</h2>
                <p className="text-[14px] text-muted">{user.email}</p>
                {account && (
                  <p className="mt-1 text-[13px] text-muted">Member since {formatDate(account.createdAt, { month: "long", year: "numeric" })}</p>
                )}
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-[14px] bg-peach/60 p-3">
                  <dt className="text-[12px] font-semibold text-muted">Active trips</dt>
                  <dd className="text-[22px] font-semibold text-heading">{active.length}</dd>
                </div>
                <div className="rounded-[14px] bg-peach/60 p-3">
                  <dt className="text-[12px] font-semibold text-muted">Favorites</dt>
                  <dd className="text-[22px] font-semibold text-heading">{favs.size}</dd>
                </div>
              </dl>
            </section>

            <nav aria-label="Account" className="rounded-[24px] bg-white p-2 shadow-card ring-1 ring-black/[0.03]">
              {[
                { href: "/bookings", label: "My bookings", icon: Luggage, note: `${bookings.length} total` },
                { href: "/favorites", label: "Favorite destinations", icon: Heart, note: `${favs.size} saved` },
                { href: "/destinations", label: "Find a new trip", icon: CalendarDays, note: "Search" },
              ].map(({ href, label, icon: Icon, note }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-3 rounded-[16px] px-4 py-3 transition-colors hover:bg-peach/60"
                >
                  <Icon className="size-5 text-coral" aria-hidden />
                  <span className="flex-1 text-[15px] font-medium text-heading">{label}</span>
                  <span className="text-[13px] text-muted">{note}</span>
                  <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              ))}
            </nav>
          </aside>

          <div className="space-y-8">
            <section className="rounded-[24px] bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8" aria-labelledby="next-trip">
              <h2 id="next-trip" className="text-[20px] font-semibold text-heading">
                Next trip
              </h2>
              {nextTrip ? (
                <Link
                  href={`/bookings/${nextTrip.id}`}
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-peach/50 p-4 transition-colors hover:bg-peach"
                >
                  <span>
                    <span className="block text-[17px] font-semibold text-heading">{nextTrip.package.title}</span>
                    <span className="text-[14px] text-body">
                      {nextTrip.package.destination.name} · departs {formatDate(nextTrip.departureDate)} · {nextTrip.travelers}{" "}
                      {nextTrip.travelers === 1 ? "traveller" : "travellers"}
                    </span>
                  </span>
                  <StatusBadge status={nextTrip.status} />
                </Link>
              ) : (
                <p className="mt-3 text-[15px] text-body">
                  No upcoming trips yet.{" "}
                  <Link href="/destinations" className="font-semibold text-coral hover:underline">
                    Explore destinations
                  </Link>
                </p>
              )}
            </section>

            <div className="grid gap-8 xl:grid-cols-2">
              <section className="rounded-[24px] bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8" aria-labelledby="details">
                <h2 id="details" className="text-[20px] font-semibold text-heading">
                  Personal details
                </h2>
                <ProfileForm name={user.name} phone={user.phone ?? ""} email={user.email} />
              </section>
              <section className="rounded-[24px] bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8" aria-labelledby="security">
                <h2 id="security" className="text-[20px] font-semibold text-heading">
                  Change password
                </h2>
                <ChangePasswordForm />
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
