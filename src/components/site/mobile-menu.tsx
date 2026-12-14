"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { UserAvatar } from "@/components/ui/avatar";
import { logoutAction } from "@/app/actions/auth";
import { NAV_ITEMS } from "./nav-config";

type Props = { user: { name: string; email: string; avatar: string | null; isAdmin: boolean } | null };

export function MobileMenu({ user }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const link = "block rounded-lg px-3 py-3 text-lg font-medium text-heading transition-colors hover:bg-peach";

  return (
    <div className="ml-auto flex items-center gap-2 lg:hidden">
      {user && (
        <Link href="/profile" aria-label="My profile" className="relative z-50 rounded-full">
          <UserAvatar name={user.name} src={user.avatar} size={36} className="ring-0" />
        </Link>
      )}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 grid size-10 place-items-center rounded-lg text-ink"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-white/95 backdrop-blur-sm transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav
          aria-label="Mobile"
          className={`mx-auto flex h-full max-w-md flex-col px-6 pt-24 pb-10 font-google-sans transition-transform duration-200 ${
            open ? "translate-y-0" : "-translate-y-3"
          }`}
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link} tabIndex={open ? 0 : -1}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-line pt-6">
            {user ? (
              <ul className="space-y-1">
                <li className="mb-3 flex items-center gap-3 rounded-xl bg-peach/50 p-3">
                  <UserAvatar name={user.name} src={user.avatar} size={48} />
                  <span className="min-w-0">
                    <span className="block truncate text-[16px] font-semibold text-heading">{user.name}</span>
                    <span className="block truncate text-[13px] text-muted">{user.email}</span>
                  </span>
                </li>
                <li>
                  <Link href="/profile" className={link} tabIndex={open ? 0 : -1}>
                    My profile
                  </Link>
                </li>
                <li>
                  <Link href="/bookings" className={link} tabIndex={open ? 0 : -1}>
                    My bookings
                  </Link>
                </li>
                <li>
                  <Link href="/favorites" className={link} tabIndex={open ? 0 : -1}>
                    Favorites
                  </Link>
                </li>
                {user.isAdmin && (
                  <li>
                    <Link href="/admin" className={link} tabIndex={open ? 0 : -1}>
                      Admin dashboard
                    </Link>
                  </li>
                )}
                <li>
                  <form action={logoutAction}>
                    <button type="submit" className={`${link} w-full text-left`} tabIndex={open ? 0 : -1}>
                      Log out
                    </button>
                  </form>
                </li>
              </ul>
            ) : (
              <div className="flex gap-3">
                <Link
                  href="/login"
                  tabIndex={open ? 0 : -1}
                  className="flex h-12 flex-1 items-center justify-center rounded-[5px] text-lg font-medium text-ink"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  tabIndex={open ? 0 : -1}
                  className="flex h-12 flex-1 items-center justify-center rounded-[5px] border border-ink text-lg font-medium text-ink"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
          <p className="mt-auto text-sm text-muted">Language: English</p>
        </nav>
      </div>
    </div>
  );
}
