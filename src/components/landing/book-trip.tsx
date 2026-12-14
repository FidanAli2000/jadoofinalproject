import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getFavoriteIds, getPackageBySlug } from "@/lib/data";
import { dateRange } from "@/lib/format";
import { FavoriteButton } from "@/components/favorite-button";

const steps = [
  {
    title: "Choose Destination",
    text: "Search by city or theme, then pick the departure date that suits you.",
    color: "bg-yellow-2",
    icon: (
      <img src="/images/selection.svg" alt="" className="absolute top-[13px] left-[13px] size-[22px] -scale-x-100" />
    ),
  },
  {
    title: "Make Payment",
    text: "Reserve your seats online and pay once our team confirms your trip.",
    color: "bg-orange",
    icon: (
      <img
        src="/images/water-sport.svg"
        alt=""
        className="absolute top-[14.07px] left-[12.97px] h-[17.86px] w-[22.054px]"
      />
    ),
  },
  {
    title: "Reach Airport on Selected Date",
    text: "Meet your guide at the airport on departure day, documents in hand.",
    color: "bg-teal",
    icon: (
      <img src="/images/taxi.svg" alt="" className="absolute top-[15.63px] left-[12.75px] h-[18.75px] w-[22.5px]" />
    ),
  },
];

export async function BookTrip() {
  const [pkg, user] = await Promise.all([getPackageBySlug("trip-to-greece"), getCurrentUser()]);
  const favs = user ? await getFavoriteIds(user.id) : new Set<string>();
  const next = pkg?.upcoming[0];

  return (
    <section id="how-it-works" aria-labelledby="book-title" className="relative scroll-mt-8">
      <div className="container-design relative px-5 pt-24 sm:px-8 lg:px-10 xl:h-[678px] xl:px-0 xl:pt-[186px]">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-start lg:justify-between xl:block">
          <div className="xl:pl-[186px]">
            <p className="text-[18px] leading-[27px] font-semibold text-body xl:ml-[3px]">Easy and Fast</p>
            <h2
              id="book-title"
              className="mt-2 max-w-[520px] font-volkhov text-[34px] leading-tight font-bold text-heading capitalize sm:text-[50px] xl:mt-[15px] xl:leading-[65px]"
            >
              <span className="xl:block">Book your next trip </span>
              <span className="xl:block">in 3 easy steps</span>
            </h2>

            <ol className="mt-10 space-y-10 xl:mt-[31px] xl:space-y-[48px]">
              {steps.map((s) => (
                <li key={s.title} className="flex items-start gap-[21px]">
                  <span aria-hidden className={`relative mt-[4px] h-[48px] w-[47px] shrink-0 rounded-[13px] ${s.color}`}>
                    {s.icon}
                  </span>
                  <div className="max-w-[327px]">
                    <h3 className="text-[16px] leading-[20px] font-bold text-body">{s.title}</h3>
                    <p className="mt-[4px] text-[16px] leading-[20px] font-normal text-body">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative mx-auto h-[459px] w-[485px] shrink-0 max-[540px]:[zoom:0.66] xl:absolute xl:top-[205px] xl:left-[815px] xl:mx-0">
            <img
              src="/images/book-blur.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute top-[-150px] left-[-90px] h-[667px] w-[654px] max-w-none"
            />

            <article className="absolute top-[59px] left-0 h-[400px] w-[370px] rounded-[26px] bg-white shadow-card transition-transform duration-300 hover:-translate-y-1">
              <Link
                href={pkg ? `/packages/${pkg.slug}` : "/destinations"}
                className="absolute inset-0 z-0 rounded-[26px]"
                aria-label={pkg ? `View ${pkg.title}` : "Browse destinations"}
              />
              <div className="pointer-events-none relative">
                <div className="absolute top-[20px] left-[25px] h-[161px] w-[321px] overflow-hidden rounded-[24px]">
                  <Image
                    src="/images/greece.png"
                    alt="Woman in a red dress overlooking Santorini's blue domes"
                    fill
                    sizes="321px"
                    className="object-cover"
                  />
                </div>
                <h3 className="absolute top-[207px] left-[25px] text-[18px] leading-[1.245] font-medium tracking-[0.27px] whitespace-nowrap text-black-soft">
                  {pkg?.title ?? "Trip To Greece"}
                </h3>
                <p className="absolute top-[242px] left-[25px] flex items-center text-[16px] leading-[1.245] font-medium tracking-[-0.08px] whitespace-nowrap text-muted">
                  {next ? dateRange(next.date, pkg!.durationDays) : "14-29 June"}
                  <span aria-hidden className="mr-[12px] ml-[3px] h-[16px] w-px bg-muted/60" />
                  by Robbin joseph
                </p>
                <div aria-hidden className="absolute top-[283px] left-[28px] flex gap-[18px]">
                  <span className="relative block size-[36px]">
                    <img src="/images/circle-bg.svg" alt="" className="absolute inset-0 size-full" />
                    <span className="absolute top-[12px] left-[11px] block size-[14px]">
                      <img src="/images/leaf-a.svg" alt="" className="absolute inset-[0_0.17%] block size-auto max-w-none" />
                      <img
                        src="/images/leaf-b.svg"
                        alt=""
                        className="absolute inset-[16.41%_4.79%_7.44%_17.66%] block size-auto max-w-none"
                      />
                    </span>
                  </span>
                  <span className="relative block size-[36px]">
                    <img src="/images/circle-bg.svg" alt="" className="absolute inset-0 size-full" />
                    <img src="/images/map.svg" alt="" className="absolute top-[11px] left-[10px] block size-[14px]" />
                  </span>
                  <span className="relative ml-[-5px] block size-[36px]">
                    <img src="/images/send.svg" alt="" className="absolute inset-0 size-full" />
                  </span>
                </div>
                <p className="absolute top-[348px] left-[25px] flex items-center gap-[15px] text-[16px] leading-[1.245] font-medium tracking-[-0.32px] whitespace-nowrap text-muted">
                  <img src="/images/building.svg" alt="" aria-hidden className="size-4 -scale-x-100" />
                  {pkg ? `${pkg.seatsPerDeparture} people going` : "24 people going"}
                </p>
              </div>
              {pkg && (
                <FavoriteButton
                  destinationId={pkg.destinationId}
                  destinationName={pkg.destination.name}
                  initial={favs.has(pkg.destinationId)}
                  variant="plain"
                  className="absolute top-[349.7px] left-[325px] z-10 h-[18.6px] w-[20px] hover:scale-110"
                />
              )}
            </article>

            <div
              aria-hidden
              className="absolute top-[278px] left-[222px] h-[129px] w-[263px] rounded-[18px] bg-white shadow-card"
            >
              <img src="/images/ellipse-shadow.svg" alt="" className="absolute top-[18px] left-[15px] h-[65px] w-[62px]" />
              <span className="absolute top-[18px] left-[20px] block size-[50px] overflow-hidden rounded-full">
                <img
                  src="/images/rome-thumb.png"
                  alt=""
                  className="absolute top-[-1px] left-[-13px] block h-[66px] w-[74px] max-w-none object-cover"
                />
              </span>
              <p className="absolute top-[16px] left-[82px] text-[14px] leading-[1.245] font-medium tracking-[-0.49px] text-muted">
                Ongoing
              </p>
              <p className="absolute top-[39px] left-[81px] text-[18px] leading-[1.245] font-medium tracking-[-0.27px] whitespace-nowrap text-black-soft">
                Trip to rome
              </p>
              <p className="absolute top-[75px] left-[80px] text-[14px] leading-[1.245] font-medium tracking-[-0.77px] whitespace-nowrap text-black-soft">
                <span className="text-lavender">40%</span> completed
              </p>
              <span className="absolute top-[102px] left-[82px] h-[5px] w-[156px] rounded-[30px] bg-surface">
                <span className="absolute inset-y-0 left-0 w-[73px] rounded-[30px] bg-lavender" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
