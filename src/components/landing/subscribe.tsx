import { PlusGrid, SUBSCRIBE_PLUS } from "./plus-grid";
import { SubscribeForm } from "./subscribe-form";

export function Subscribe() {
  return (
    <section aria-labelledby="subscribe-title" className="relative">
      <div className="container-design relative px-5 pt-20 pb-16 sm:px-8 lg:px-10 xl:h-[697px] xl:px-0 xl:pt-[111px] xl:pb-0">
        <div className="relative xl:h-[490px]">
          <div
            aria-hidden
            className="absolute inset-0 rounded-[20px] rounded-tl-[60px] bg-[#dfd7f9]/20 sm:rounded-tl-[129px] xl:inset-auto xl:top-[13px] xl:left-[135px] xl:h-[407px] xl:w-[1170px]"
          />

          <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
            <div
              className="absolute top-[-4.22px] left-[1102.7px] h-[290.877px] w-[284.804px] opacity-10"
              style={{
                maskImage: "url(/images/sub-mask1.svg)",
                maskPosition: "-61.696px 17.217px",
                maskSize: "264px 351.522px",
                maskRepeat: "no-repeat",
              }}
            >
              <img src="/images/sub-rings1.svg" alt="" className="absolute inset-0 block size-full max-w-none" />
            </div>
            <div className="absolute top-[59px] left-[135px] h-[361px] w-[393px] overflow-hidden rounded-bl-[20px]">
              <div className="absolute top-[85.73px] left-[19.32px] flex h-[389.448px] w-[397.19px] items-center justify-center">
                <div className="relative h-[397.19px] w-[389.448px] flex-none rotate-90 opacity-10">
                  <img src="/images/sub-rings2.svg" alt="" className="absolute inset-0 block size-full max-w-none" />
                </div>
              </div>
            </div>
          </div>

          <img
            src="/images/send-badge.svg"
            alt=""
            aria-hidden
            className="absolute -top-6 -right-2 size-[52px] sm:size-[70px] xl:top-0 xl:right-auto xl:left-[1255px]"
          />
          <PlusGrid cells={SUBSCRIBE_PLUS} className="top-[324px] left-[1251px] hidden xl:block" />

          <div className="relative px-5 py-14 sm:px-10 xl:px-0 xl:py-0 xl:pt-[92px]">
            <h2
              id="subscribe-title"
              className="mx-auto max-w-[881px] text-center text-[22px] leading-[1.55] font-semibold text-body sm:text-[28px] xl:text-[33px] xl:leading-[54px]"
            >
              <span className="xl:block">Subscribe to get information, latest news and other </span>
              <span className="xl:block">interesting offers about Jadoo</span>
            </h2>
            <div className="mt-10 xl:mt-[74px]">
              <SubscribeForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
