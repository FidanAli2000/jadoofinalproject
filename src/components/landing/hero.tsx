import Image from "next/image";
import Link from "next/link";
import { Plane } from "./plane";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="container-design relative flex flex-col px-5 pt-12 pb-16 sm:px-8 lg:flex-row lg:items-start lg:px-10 xl:h-[879px] xl:px-0 xl:pt-0 xl:pb-0">
        <div className="relative z-10 lg:w-1/2 xl:w-auto xl:pt-[130px] xl:pl-[148px]">
          <p className="animate-fade-up text-[15px] leading-[30px] font-bold text-coral uppercase sm:text-[20px] xl:ml-[2px]">
            Best Destinations around the world
          </p>

          <h1
            id="hero-title"
            className="animate-fade-up relative mt-4 font-volkhov text-[44px] leading-[1.08] font-bold tracking-[-0.04em] text-navy [animation-delay:60ms] sm:text-[64px] xl:mt-[24px] xl:ml-[2px] xl:text-[84px] xl:leading-[89px] xl:tracking-[-3.36px] xl:whitespace-nowrap"
          >
            <img
              src="/images/underline.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute top-[69px] left-[243px] hidden h-[12px] w-[385px] max-w-none xl:block"
            />
            <span className="relative">
              <span className="xl:block">Travel, enjoy </span>
              <span className="xl:block">and live a new </span>
              <span className="xl:block">and full life</span>
            </span>
          </h1>

          <p className="animate-fade-up mt-6 max-w-[477px] text-[16px] leading-[30px] font-medium text-body [animation-delay:120ms] xl:mt-[30px]">
            Discover hand-picked trips to the world&apos;s most loved cities. We plan every flight, hotel and
            guided visit, so you can simply pack, travel and enjoy.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-[44px] gap-y-4 [animation-delay:180ms] xl:mt-[34px]">
            <Link
              href="/destinations"
              className="flex h-[60px] w-[170px] items-center justify-center rounded-[10px] bg-yellow font-google-sans text-[18px] font-medium text-white shadow-[0_20px_35px_0_#f1a50126] transition-all hover:-translate-y-0.5 hover:bg-[#e09a00] hover:shadow-[0_24px_40px_0_#f1a50140]"
            >
              Find out more
            </Link>
            <Link href="#how-it-works" className="group flex items-center gap-[21px]">
              <span className="relative block size-[52px] transition-transform group-hover:scale-105">
                <img
                  src="/images/play-button.svg"
                  alt=""
                  className="absolute top-[-15px] left-[-30px] block size-[112px] max-w-none"
                />
              </span>
              <span className="text-[17px] font-medium text-gray-text transition-colors group-hover:text-coral">
                Play Demo
              </span>
            </Link>
          </div>
        </div>

        <div className="relative mx-auto mt-12 aspect-[765/764] w-full max-w-[560px] lg:mt-0 lg:max-w-none lg:flex-1 xl:absolute xl:top-[18px] xl:left-[565px] xl:mt-0 xl:w-[765px] xl:flex-none">
          <Plane className="absolute top-[13.48%] left-[83.84%] h-[20.07%] w-[15.45%] scale-[var(--plane-scale)] [--plane-scale:0.75] sm:[--plane-scale:1]" />
          <Image
            src="/images/traveller.png"
            alt="Smiling traveller with a backpack sitting on an orange suitcase"
            fill
            priority
            sizes="(min-width: 1280px) 765px, (min-width: 1024px) 50vw, 100vw"
            className="relative object-cover"
          />
          <Plane className="absolute top-[7.33%] left-[20.57%] h-[20.07%] w-[15.45%] scale-[var(--plane-scale)] [--plane-scale:0.75] sm:[--plane-scale:1]" />
        </div>
      </div>
    </section>
  );
}
