import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, Star, Sun, Users } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { FavoriteButton } from "@/components/favorite-button";
import { getCurrentUser } from "@/lib/auth";
import { getDestinationBySlug, getFavoriteIds, getRelatedDestinations } from "@/lib/data";
import { formatDate, money } from "@/lib/format";

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dest = await getDestinationBySlug(slug);
  if (!dest) return { title: "Destination not found" };
  return {
    title: `${dest.name} trips`,
    description: dest.summary,
    alternates: { canonical: `/destinations/${dest.slug}` },
    openGraph: { title: `${dest.name} trips · Jadoo`, description: dest.summary, images: [dest.image] },
  };
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const dest = await getDestinationBySlug(slug);
  if (!dest) notFound();

  const [user, related] = await Promise.all([getCurrentUser(), getRelatedDestinations(dest.id)]);
  const favs = user ? await getFavoriteIds(user.id) : new Set<string>();

  return (
    <>
      <PageHeader
        eyebrow={dest.country}
        title={dest.name}
        crumbs={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations" }, { label: dest.name }]}
        actions={
          <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-card ring-1 ring-black/[0.03]">
            <span className="text-[14px] font-semibold text-heading">
              {favs.has(dest.id) ? "In your favorites" : "Save to favorites"}
            </span>
            <FavoriteButton
              destinationId={dest.id}
              destinationName={dest.name}
              initial={favs.has(dest.id)}
              variant="plain"
              className="size-8 rounded-full hover:bg-peach"
            />
          </div>
        }
      />

      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,420px)_1fr]">
          <div className="relative aspect-[314/457] max-h-[600px] w-full overflow-hidden rounded-[24px] shadow-card-strong lg:max-w-[420px]">
            <Image src={dest.image} alt={dest.name} fill priority sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
          </div>

          <div>
            <p className="text-[18px] leading-[30px] font-medium text-body">{dest.summary}</p>
            <p className="mt-5 text-[16px] leading-[28px] text-body">{dest.description}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[18px] bg-white p-5 shadow-card ring-1 ring-black/[0.03]">
                <dt className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                  <Star className="size-4 text-yellow" aria-hidden /> Traveller rating
                </dt>
                <dd className="mt-2 text-[22px] font-semibold text-heading">{dest.rating.toFixed(1)} / 5</dd>
              </div>
              <div className="rounded-[18px] bg-white p-5 shadow-card ring-1 ring-black/[0.03]">
                <dt className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                  <Sun className="size-4 text-orange" aria-hidden /> Best time to go
                </dt>
                <dd className="mt-2 text-[16px] font-semibold text-heading">{dest.bestSeason}</dd>
              </div>
              <div className="rounded-[18px] bg-white p-5 shadow-card ring-1 ring-black/[0.03]">
                <dt className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                  <CalendarDays className="size-4 text-teal" aria-hidden /> Trips available
                </dt>
                <dd className="mt-2 text-[22px] font-semibold text-heading">{dest.packages.length}</dd>
              </div>
            </dl>

            <h2 className="mt-12 font-volkhov text-[28px] font-bold text-heading">Trips to {dest.name}</h2>
            {dest.packages.length === 0 ? (
              <p className="mt-4 text-body">New departures are being scheduled. Check back soon.</p>
            ) : (
              <ul className="mt-5 space-y-4">
                {dest.packages.map((p) => {
                  const next = p.upcoming.find((d) => d.seatsLeft > 0);
                  return (
                    <li key={p.id}>
                      <Link
                        href={`/packages/${p.slug}`}
                        className="group flex flex-col gap-4 rounded-[20px] bg-white p-5 shadow-card ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-card-strong sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <h3 className="text-[18px] font-semibold text-heading group-hover:text-coral">{p.title}</h3>
                          <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[14px] font-medium text-body">
                            <span className="flex items-center gap-1.5">
                              <Clock className="size-4 text-lavender" aria-hidden /> {p.durationDays} days
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Users className="size-4 text-lavender" aria-hidden />
                              {next ? `Next departure ${formatDate(next.date)} · ${next.seatsLeft} seats` : "Fully booked"}
                            </span>
                          </p>
                        </div>
                        <p className="shrink-0 text-right text-[13px] text-muted">
                          from <span className="block text-[22px] font-semibold text-heading">{money(p.price)}</span>
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {dest.reviews.length > 0 && (
          <section aria-labelledby="reviews" className="mt-20">
            <h2 id="reviews" className="font-volkhov text-[28px] font-bold text-heading">
              What travellers say
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {dest.reviews.map((r) => (
                <li key={r.id} className="rounded-[10px] bg-white p-8 shadow-card ring-1 ring-black/[0.03]">
                  <p className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`size-4 ${i < r.rating ? "fill-yellow text-yellow" : "text-line"}`} aria-hidden />
                    ))}
                  </p>
                  <blockquote className="mt-4 text-[16px] leading-[32px] font-medium text-body">{r.content}</blockquote>
                  <p className="mt-4 text-[18px] font-semibold text-body">{r.authorName}</p>
                  <p className="text-[14px] font-medium text-body">{r.authorTitle}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-20">
            <h2 id="related" className="font-volkhov text-[28px] font-bold text-heading">
              You might also like
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="group block overflow-hidden rounded-[24px] bg-white shadow-card transition-all hover:-translate-y-1.5 hover:shadow-card-strong"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={d.image}
                        alt={d.name}
                        fill
                        sizes="(min-width: 1024px) 380px, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between px-5 py-5">
                      <span className="text-[18px] font-medium text-body">{d.name}</span>
                      {d.fromPrice && <span className="text-[16px] font-medium text-body">from {money(d.fromPrice)}</span>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
