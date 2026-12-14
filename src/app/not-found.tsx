import Link from "next/link";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Plane } from "@/components/landing/plane";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <SiteHeader />
      <main id="main" className="container-design flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
        <div className="relative h-[153px] w-[118px]">
          <Plane className="absolute inset-0" />
        </div>
        <p className="mt-6 text-[18px] font-bold text-coral uppercase">Error 404</p>
        <h1 className="mt-2 font-volkhov text-[40px] font-bold text-heading sm:text-[50px]">This page flew away</h1>
        <p className="mt-3 max-w-md text-[16px] text-body">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link
          href="/"
          className="mt-8 flex h-[60px] w-[170px] items-center justify-center rounded-[10px] bg-yellow font-google-sans text-[18px] font-medium text-white shadow-[0_20px_35px_0_#f1a50126] hover:bg-[#e09a00]"
        >
          Back home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
