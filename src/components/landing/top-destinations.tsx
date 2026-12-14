import Image from "next/image";
import Link from "next/link";
import { getFeaturedDestinations, getFavoriteIds } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth";
import { compactPrice } from "@/lib/format";
import { FavoriteButton } from "@/components/favorite-button";
import { cn } from "@/lib/format";

const cardOffsets = ["", "xl:ml-[35px]", "xl:ml-[60px]"];

export async function TopDestinations() {
  const [items, user] = await Promise.all([getFeaturedDestinations(), getCurrentUser()]);
  const favs = user ? await getFavoriteIds(user.id) : new Set<string>();

  return (
    <section id="destinations" aria-labelledby="destinations-title" className="relative scroll-mt-8">
      <div className="container-design relative px-5 pt-20 sm:px-8 lg:px-10 xl:px-0 xl:pt-[123px]">
        <div className="text-center">
          <p className="text-[18px] leading-[27px] font-semibold text-body xl:pr-[76px]">Top Selling</p>
          <h2
            id="destinations-title"
            className="mt-2 font-volkhov text-[34px] leading-tight font-bold text-heading capitalize sm:text-[50px] xl:mt-[8px] xl:pr-[42px] xl:leading-[65px]"
          >
            Top Destinations
          </h2>
        </div>

        <div className="relative mt-12 xl:mt-[60px]">
          <img
            src="/images/dest-decore.svg"
            alt=""
            aria-hidden
            className="pointer-events-none absolute top-[157.5px] left-[1178.5px] hidden h-[253px] w-[97px] max-w-none xl:block"
          />
          <ul className="relative grid grid-cols-1 justify-items-center gap-10 md:grid-cols-2 lg:grid-cols-3 xl:flex xl:gap-0 xl:pl-[173px]">
            {items.map((d, i) => (
              <li
                key={d.id}
                className={cn(
                  "group/card relative w-full max-w-[315px] transition-transform duration-300 hover:-translate-y-2 xl:w-[315px]",
                  cardOffsets[i],
                )}
              >
                <Link
                  href={`/destinations/${d.slug}`}
                  className="group relative block h-[457px] w-full rounded-[24px] shadow-card transition-shadow duration-300 hover:shadow-card-strong"
                >
                  <div className="absolute inset-y-0 right-0 left-px overflow-hidden rounded-[24px]">
                    <Image
                      src={d.image}
                      alt={`${d.name} skyline`}
                      fill
                      sizes="314px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-[130px] rounded-b-[24px] bg-white">
                    <div className="flex items-start justify-between pt-[27px] pr-[25px] pl-[20px]">
                      <h3 className="text-[18px] leading-[1.245] font-medium text-body">{d.name}</h3>
                      {d.flagship && (
                        <p className="pt-px text-[18px] leading-[1.245] font-medium text-body">
                          <span className="sr-only">From </span>
                          {compactPrice(d.flagship.price)}
                        </p>
                      )}
                    </div>
                    {d.flagship && (
                      <p className="mt-[19px] flex items-center gap-[14px] pl-[20px] text-[16px] leading-[20px] font-medium text-body">
                        <span className="relative block size-5 overflow-hidden">
                          <img
                            src="/images/navigation.svg"
                            alt=""
                            className="absolute inset-[9.37%_9.38%_9.37%_9.37%] block size-auto max-w-none"
                          />
                        </span>
                        {d.flagship.durationDays} Days Trip
                      </p>
                    )}
                  </div>
                </Link>
                <FavoriteButton
                  destinationId={d.id}
                  destinationName={d.name}
                  initial={favs.has(d.id)}
                  revealOnHover
                  className="absolute top-[15px] right-4 z-10"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
