import { cn } from "@/lib/format";

const logos = [
  { name: "Axon Airlines", src: "/images/logo-axon.png", w: 130, h: 130, pos: "xl:top-[16px] xl:left-[186px]" },
  { name: "Jetstar", src: "/images/logo-jetstar.png", w: 172.857, h: 110, pos: "xl:top-[27px] xl:left-[393px]" },
  { name: "Expedia", src: "/images/logo-expedia.png", w: 162, h: 162, pos: "xl:top-0 xl:left-[656px]", active: true },
  { name: "Qantas", src: "/images/logo-qantas.png", w: 162, h: 32, pos: "xl:top-[67px] xl:left-[904px]" },
  { name: "Alitalia", src: "/images/logo-alitalia.png", w: 94, h: 21, pos: "xl:top-[71px] xl:left-[1165px]" },
];

export function PartnerLogos() {
  return (
    <section aria-label="Our travel partners" className="relative">
      <div className="container-design relative px-5 pt-16 sm:px-8 lg:px-10 xl:h-[258px] xl:px-0 xl:pt-[96px]">
        <ul className="group/logos relative flex flex-wrap items-center justify-center gap-x-6 gap-y-2 max-sm:[zoom:0.62] xl:block xl:h-[162px]">
          {logos.map((l) => (
            <li
              key={l.name}
              className={cn(
                "group/logo relative grid place-items-center xl:absolute",
                l.pos,
              )}
              style={{ width: l.w, height: l.h }}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-1/2 left-1/2 h-[86px] w-[241px] -translate-x-1/2 -translate-y-[calc(50%-4px)] rounded-[10px] bg-white shadow-card transition-opacity duration-300",
                  l.active
                    ? "opacity-100 group-hover/logos:opacity-0 group-hover/logo:!opacity-100"
                    : "opacity-0 group-hover/logo:opacity-100",
                )}
              />
              <img
                src={l.src}
                alt={l.name}
                width={l.w}
                height={l.h}
                loading="lazy"
                className={cn(
                  "relative block size-full max-w-none object-cover transition-all duration-300",
                  l.active
                    ? "group-hover/logos:mix-blend-luminosity group-hover/logo:!mix-blend-normal"
                    : "mix-blend-luminosity group-hover/logo:mix-blend-normal",
                )}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
