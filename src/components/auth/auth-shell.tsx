import Image from "next/image";
import type { ReactNode } from "react";
import { Plane } from "@/components/landing/plane";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="container-design grid items-center gap-12 px-5 pt-10 sm:px-8 lg:grid-cols-2 lg:px-10 xl:px-[150px] xl:pt-16">
      <div className="mx-auto w-full max-w-[440px] rounded-[26px] bg-white p-7 shadow-card-strong ring-1 ring-black/[0.03] sm:p-10">
        <h1 className="font-volkhov text-[34px] leading-tight font-bold text-heading">{title}</h1>
        <p className="mt-2 mb-8 text-[15px] text-body">{subtitle}</p>
        {children}
      </div>
      <div aria-hidden className="relative mx-auto hidden aspect-[765/764] w-full max-w-[520px] lg:block">
        <Plane className="absolute top-[7%] left-[10%] h-[20%] w-[15.45%]" />
        <Image src="/images/traveller.png" alt="" fill sizes="520px" className="object-contain" />
      </div>
    </div>
  );
}
