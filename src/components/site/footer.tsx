import Link from "next/link";

const columns = [
  {
    title: "Company",
    className: "xl:w-[180px]",
    links: [
      { label: "About", href: "/info/about" },
      { label: "Careers", href: "/info/careers" },
      { label: "Mobile", href: "/info/mobile" },
    ],
  },
  {
    title: "Contact",
    className: "xl:w-[180px]",
    links: [
      { label: "Help/FAQ", href: "/info/help" },
      { label: "Press", href: "/info/press" },
      { label: "Affiliates", href: "/info/affiliates" },
    ],
  },
  {
    title: "More",
    className: "xl:w-[196px]",
    links: [
      { label: "Airline fees", href: "/info/airline-fees" },
      { label: "Airline", href: "/info/airlines" },
      { label: "Low fare tips", href: "/info/low-fare-tips" },
    ],
  },
];

function SocialIcon({ href, label, src }: { href: string; label: string; src: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative block size-[41px] rounded-full transition-transform hover:-translate-y-0.5"
    >
      <img src={src} alt="" className="absolute top-[-8px] left-[-10px] block size-[61px] max-w-none" />
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden">
        <div className="container-design relative h-full">
          <img
            src="/images/footer-decore.svg"
            alt=""
            className="absolute top-[-13px] left-[1175px] hidden h-[797px] w-[779px] max-w-none xl:block"
          />
        </div>
      </div>

      <div className="container-design relative px-5 pt-0 pb-10 sm:px-8 lg:px-10 xl:px-0 xl:pb-[79px]">
        <div className="flex flex-col gap-10 md:flex-row md:flex-wrap md:justify-between xl:flex-nowrap xl:justify-start xl:gap-0 xl:pl-[186px]">
          <div className="md:w-full lg:w-auto xl:w-[290px]">
            <Link href="/" className="inline-block font-poppins text-[44px] leading-[66px] font-medium text-navy">
              Jadoo.
            </Link>
            <p className="mt-[19px] w-[207px] text-[13px] leading-[1.245] font-medium text-body">
              Book your trip in minute, get full
              <br />
              Control for much longer.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:flex sm:gap-16 xl:contents">
            {columns.map((col) => (
              <div key={col.title} className={`xl:pt-[21px] ${col.className}`}>
                <h2 className="text-[21px] leading-[1.245] font-bold text-black-soft">{col.title}</h2>
                <ul className="mt-[34px] space-y-[12.5px]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[18px] leading-[1.245] font-medium whitespace-nowrap text-body transition-colors hover:text-coral"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="xl:pt-[21px] xl:pl-[2px]">
            <div className="flex items-start gap-[25px]">
              <SocialIcon href="https://www.facebook.com" label="Jadoo on Facebook" src="/images/social-facebook.svg" />
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jadoo on Instagram"
                className="relative block size-[45px] rounded-full transition-transform hover:-translate-y-0.5"
              >
                <img
                  src="/images/insta-bg.png"
                  alt=""
                  width={65}
                  height={65}
                  className="absolute top-[-8px] left-[-10px] block size-[65px] max-w-none"
                />
                <span className="absolute top-[14px] left-[15px] block size-4 overflow-hidden">
                  <img src="/images/insta-a.svg" alt="" className="absolute inset-0 block size-full max-w-none" />
                  <img
                    src="/images/insta-b.svg"
                    alt=""
                    className="absolute inset-[11.91%_11.91%_76.37%_76.37%] block size-auto max-w-none"
                  />
                  <img src="/images/insta-c.svg" alt="" className="absolute inset-[23.63%] block size-auto max-w-none" />
                </span>
              </a>
              <div className="pt-[2px]">
                <SocialIcon href="https://x.com" label="Jadoo on X (Twitter)" src="/images/social-twitter.svg" />
              </div>
            </div>
            <p className="mt-[26px] -ml-[0px] text-[20px] leading-[1.245] font-medium tracking-[0.1px] text-body xl:ml-[2px]">
              Discover our app
            </p>
            <div className="mt-[16px] flex gap-[7px]">
              <Link href="/info/mobile" aria-label="Jadoo app for Android" className="transition-opacity hover:opacity-85">
                <img src="/images/google-play.svg" alt="" className="block h-[35px] w-[107px]" />
              </Link>
              <Link
                href="/info/mobile"
                aria-label="Jadoo app for iPhone"
                className="relative block h-[35px] w-[100px] rounded-[17.5px] bg-black-soft transition-opacity hover:opacity-85"
              >
                <img src="/images/apple.svg" alt="" className="absolute top-[8px] left-[17.44px] block h-[16px] w-[13.124px]" />
                <img
                  src="/images/app-store-text.svg"
                  alt=""
                  className="absolute top-[8.62px] left-[36px] block h-[17.38px] w-[54.494px]"
                />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-12 text-center text-[14px] leading-[1.245] font-medium text-body xl:mt-[81px]">
          All rights reserved@jadoo.co
        </p>
      </div>
    </footer>
  );
}
