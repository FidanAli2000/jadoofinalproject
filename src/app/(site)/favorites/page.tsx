import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { FavoriteButton } from "@/components/favorite-button";
import { requireUser } from "@/lib/auth";
import { getFavoriteDestinations } from "@/lib/data";

export const metadata: Metadata = { title: "Favorites", robots: { index: false } };

export default async function FavoritesPage() {
  const user = await requireUser("/favorites");
  const favorites = await getFavoriteDestinations(user.id);

  return (
    <>
      <PageHeader
        eyebrow="Saved"
        title="Favorite destinations"
        crumbs={[{ label: "Home", href: "/" }, { label: "Favorites" }]}
      />
      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        {favorites.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-[24px] border border-dashed border-line px-6 py-16 text-center">
            <Heart className="size-10 text-coral" aria-hidden />
            <h2 className="mt-4 text-[20px] font-semibold text-heading">Save places you love</h2>
            <p className="mt-2 max-w-md text-[15px] text-body">
              Tap the heart on any destination to keep it here for later.
            </p>
            <Link href="/destinations" className="mt-6 font-semibold text-coral hover:underline">
              Browse destinations
            </Link>
          </div>
        ) : (
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((d) => (
              <li key={d.id} className="group/card relative">
                <Link
                  href={`/destinations/${d.slug}`}
                  className="block overflow-hidden rounded-[24px] bg-white shadow-card transition-all hover:-translate-y-1.5 hover:shadow-card-strong"
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image src={d.image} alt={d.name} fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover" />
                  </div>
                  <div className="px-5 py-5">
                    <h2 className="text-[18px] font-medium text-body">{d.name}</h2>
                    <p className="mt-1 line-clamp-2 text-[14px] text-muted">{d.summary}</p>
                  </div>
                </Link>
                <FavoriteButton
                  destinationId={d.id}
                  destinationName={d.name}
                  initial
                  className="absolute top-4 right-4"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
