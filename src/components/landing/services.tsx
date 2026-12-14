import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { Plane } from "./plane";
import { PlusGrid, SERVICES_PLUS } from "./plus-grid";

type Service = {
  title: string;
  text: string;
  icon: ReactNode;
  defaultActive?: boolean;
};

function Blob({ className, radius }: { className: string; radius: string }) {
  return <div aria-hidden className={cn("absolute h-[49px] w-[50px] bg-peach", radius, className)} />;
}

const services: Service[] = [
  {
    title: "Calculated Weather",
    text: "Live forecasts for every stop, so you always pack right.",
    icon: (
      <>
        <Blob className="top-[73px] left-[150px]" radius="rounded-tl-[10px] rounded-tr-[5px] rounded-br-[18px] rounded-bl-[5px]" />
        <img src="/images/satellite.svg" alt="" className="absolute top-[44px] left-[108px] h-[70px] w-[66.737px]" />
      </>
    ),
  },
  {
    title: "Best Flights",
    text: "We compare airlines to find fares and times that suit you.",
    defaultActive: true,
    icon: (
      <>
        <Blob className="top-[42px] left-[112.81px]" radius="rounded-tl-[5px] rounded-tr-[10px] rounded-br-[5px] rounded-bl-[18px]" />
        <Plane className="absolute top-0 left-[89.57px] h-[153.332px] w-[118.164px]" />
      </>
    ),
  },
  {
    title: "Local Events",
    text: "Concerts, festivals and food markets near your hotel.",
    icon: (
      <>
        <Blob className="top-[42px] left-[142.5px]" radius="rounded-tl-[5px] rounded-tr-[18px] rounded-br-[5px] rounded-bl-[10px]" />
        <img
          src="/images/mic.png"
          alt=""
          className="absolute top-[48px] left-[125.5px] h-[69px] w-[40px] rounded-br-[30px] rounded-bl-[35px] object-cover"
        />
      </>
    ),
  },
  {
    title: "Customization",
    text: "Tailor dates, rooms and activities to fit your trip.",
    icon: (
      <>
        <Blob className="top-[72px] left-[149.5px]" radius="rounded-tl-[5px] rounded-tr-[10px] rounded-br-[5px] rounded-bl-[18px]" />
        <img src="/images/settings.svg" alt="" className="absolute top-[55px] left-[122.5px] size-[50px]" />
      </>
    ),
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-8">
      <div className="container-design relative px-5 pt-16 sm:px-8 lg:px-10 xl:h-[525px] xl:px-0 xl:pt-0">
        <PlusGrid cells={SERVICES_PLUS} className="top-0 left-[1229px] hidden xl:block" />

        <div className="text-center xl:pr-[38px]">
          <p className="pt-0 text-[18px] leading-[27px] font-semibold text-body uppercase xl:pt-[8px]">Category</p>
          <h2
            id="services-title"
            className="mt-2 font-volkhov text-[34px] leading-tight font-bold text-heading capitalize sm:text-[50px] xl:mt-[10px] xl:leading-[65px]"
          >
            We Offer Best Services
          </h2>
        </div>

        <ul className="group/services mt-10 grid grid-cols-1 justify-items-center gap-y-4 sm:grid-cols-2 xl:mt-[66px] xl:grid-cols-[300px_300px_300px_300px] xl:justify-items-start xl:gap-x-[1.2px] xl:pl-[99px]">
          {services.map((s) => (
            <li key={s.title} className="group/col relative h-[349px] w-[300px]">
              <div
                aria-hidden
                className={cn(
                  "absolute inset-0 transition-all duration-300",
                  s.defaultActive
                    ? "opacity-100 group-hover/services:opacity-0 group-hover/col:!opacity-100"
                    : "translate-y-2 opacity-0 group-hover/col:translate-y-0 group-hover/col:opacity-100",
                )}
              >
                <div className="absolute top-[249px] left-[-19px] size-[100px] rounded-tl-[30px] rounded-br-[10px] bg-coral" />
                <div className="absolute top-[2px] left-[16px] h-[314px] w-[267px] rounded-[36px] bg-white shadow-card" />
              </div>

              <div className="relative h-full">
                <div aria-hidden className="relative h-[151px]">
                  {s.icon}
                </div>
                <h3 className="text-center font-open-sans text-[20px] leading-[27px] font-semibold text-[#1e1d4c]">
                  {s.title}
                </h3>
                <p className="mx-auto mt-[15px] w-[181px] text-center text-[16px] leading-[26px] font-medium text-body">
                  {s.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
