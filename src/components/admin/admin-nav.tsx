"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Globe2, LayoutDashboard, Package, Users } from "lucide-react";
import { cn } from "@/lib/format";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/admin/destinations", label: "Destinations", icon: Globe2 },
  { href: "/admin/packages", label: "Packages", icon: Package },
  { href: "/admin/users", label: "Users", icon: Users },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="overflow-x-auto px-3 pb-3 lg:px-3 lg:pb-0">
      <ul className="flex gap-1 lg:flex-col">
        {items.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] font-medium whitespace-nowrap transition-colors",
                  active ? "bg-peach text-coral" : "text-body hover:bg-surface hover:text-heading",
                )}
              >
                <Icon className="size-[18px]" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
