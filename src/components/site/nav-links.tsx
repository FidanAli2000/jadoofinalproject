"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/format";
import { NAV_ITEMS } from "./nav-config";

function Links() {
  const pathname = usePathname();
  const category = useSearchParams().get("category");

  return (
    <ul className="flex items-center">
      {NAV_ITEMS.map((item) => {
        const active = item.match(pathname, category);
        return (
          <li key={item.href} className={item.className}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative font-google-sans text-[17px] leading-[22px] font-medium transition-colors hover:text-coral",
                "after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-coral after:transition-transform",
                active ? "text-coral after:scale-x-100" : "text-ink after:scale-x-0",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function StaticLinks() {
  return (
    <ul className="flex items-center">
      {NAV_ITEMS.map((item) => (
        <li key={item.href} className={item.className}>
          <Link href={item.href} className="font-google-sans text-[17px] leading-[22px] font-medium text-ink">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NavLinks() {
  return (
    <Suspense fallback={<StaticLinks />}>
      <Links />
    </Suspense>
  );
}
