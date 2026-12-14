import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, Users } from "lucide-react";
import type { PackageWithAvailability } from "@/lib/data";
import { formatDate, money } from "@/lib/format";

export function PackageCard({ pkg, travelers = 1 }: { pkg: PackageWithAvailability; travelers?: number }) {
  const next = pkg.upcoming.find((d) => d.seatsLeft >= travelers) ?? pkg.upcoming[0];
  const lowSeats = next && next.seatsLeft > 0 && next.seatsLeft <= 5;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[24px] bg-white shadow-card ring-1 ring-black/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-strong sm:flex-row">
      <div className="relative h-56 shrink-0 overflow-hidden sm:h-auto sm:w-[240px]">
        <Image
          src={pkg.destination.image}
          alt={pkg.destination.name}
          fill
          sizes="(min-width: 640px) 240px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {pkg.category && (
          <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-heading backdrop-blur">
            {pkg.category.name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[14px] font-semibold text-coral">{pkg.destination.name}</p>
        <h3 className="mt-1 text-[20px] leading-snug font-semibold text-heading">
          <Link href={`/packages/${pkg.slug}`} className="after:absolute after:inset-0">
            {pkg.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-[24px] text-body">{pkg.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium text-body">
          <li className="flex items-center gap-1.5">
            <Clock className="size-4 text-lavender" aria-hidden /> {pkg.durationDays} days
          </li>
          {next && (
            <li className="flex items-center gap-1.5">
              <CalendarDays className="size-4 text-lavender" aria-hidden /> Next: {formatDate(next.date)}
            </li>
          )}
          {next && (
            <li className={`flex items-center gap-1.5 ${lowSeats ? "text-orange" : ""}`}>
              <Users className="size-4 text-lavender" aria-hidden />
              {next.seatsLeft === 0 ? "Sold out" : `${next.seatsLeft} seats left`}
            </li>
          )}
        </ul>
        <div className="mt-auto flex items-end justify-between pt-5">
          <p className="text-[13px] text-muted">
            From <span className="block text-[24px] font-semibold text-heading">{money(pkg.price)}</span>
            per traveller
          </p>
          <span className="rounded-[10px] bg-peach px-4 py-2.5 text-[15px] font-semibold text-coral transition-colors group-hover:bg-coral group-hover:text-white">
            View trip
          </span>
        </div>
      </div>
    </article>
  );
}
