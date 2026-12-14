import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SearchX } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SearchForm } from "@/components/search/search-form";
import { PackageCard } from "@/components/search/package-card";
import { getCategories, getDestinationList, searchPackages } from "@/lib/data";
import { searchSchema } from "@/lib/validation";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Destinations & trips",
  description: "Search Jadoo trips by destination, trip type, travel date and number of travellers.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage({ searchParams }: PageProps<"/destinations">) {
  const raw = await searchParams;
  const pick = (k: string) => (Array.isArray(raw[k]) ? raw[k]![0] : raw[k]);
  const filters = searchSchema.parse({
    q: pick("q") || undefined,
    category: pick("category") || undefined,
    date: pick("date") || undefined,
    travelers: pick("travelers") || undefined,
  });

  const [categories, destinations, results] = await Promise.all([
    getCategories(),
    getDestinationList(),
    searchPackages(filters),
  ]);

  const activeCategory = categories.find((c) => c.slug === filters.category);
  const hasFilters = Boolean(filters.q || filters.category || filters.date || filters.travelers);

  return (
    <>
      <PageHeader
        eyebrow={activeCategory ? activeCategory.name : "Explore"}
        title={activeCategory ? `${activeCategory.name} we love` : "Find your next trip"}
        description={
          activeCategory?.description ??
          "Search by destination, trip type, date and group size. Availability updates live as seats are booked."
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
      />

      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        <div className="mt-8">
          <SearchForm
            key={JSON.stringify(filters)}
            defaults={filters}
            categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
            destinations={destinations.map((d) => ({ slug: d.slug, name: d.name }))}
          />
        </div>

        {!hasFilters && (
          <section aria-labelledby="all-destinations" className="mt-14">
            <h2 id="all-destinations" className="font-volkhov text-[28px] font-bold text-heading">
              All destinations
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {destinations.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-[24px] shadow-card"
                  >
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(min-width: 1024px) 280px, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-5 pt-16">
                      <span className="block text-[18px] font-semibold text-white">{d.name}</span>
                      <span className="text-[13px] text-white/80">Best: {d.bestSeason}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="results-title" className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="results-title" className="font-volkhov text-[28px] font-bold text-heading">
              {hasFilters ? "Matching trips" : "All trips"}
            </h2>
            <p className="text-[15px] font-medium text-body" aria-live="polite">
              {results.length} {results.length === 1 ? "trip" : "trips"}
              {filters.date ? ` departing ${formatDate(filters.date)} – 30 days after` : ""}
              {filters.travelers ? ` · ${filters.travelers} travellers` : ""}
            </p>
          </div>

          {results.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-[24px] border border-dashed border-line px-6 py-16 text-center">
              <SearchX className="size-10 text-coral" aria-hidden />
              <h3 className="mt-4 text-[20px] font-semibold text-heading">No trips match these filters</h3>
              <p className="mt-2 max-w-md text-[15px] text-body">
                Try another date, fewer travellers or a different trip type. New departures are added every month.
              </p>
              <Link href="/destinations" className="mt-6 font-semibold text-coral hover:underline">
                Clear all filters
              </Link>
            </div>
          ) : (
            <ul className="mt-6 grid gap-6 lg:grid-cols-2">
              {results.map((p) => (
                <li key={p.id}>
                  <PackageCard pkg={p} travelers={filters.travelers} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
