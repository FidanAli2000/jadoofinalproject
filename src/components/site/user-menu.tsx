"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ChevronDown, Heart, LayoutDashboard, LogOut, Luggage, UserRound } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { UserAvatar } from "@/components/ui/avatar";
import { useDismiss } from "./use-dismiss";

type Props = { name: string; email: string; avatar: string | null; isAdmin: boolean };

export function UserMenu({ name, email, avatar, isAdmin }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const firstName = name.split(" ")[0];

  const item =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-heading transition-colors hover:bg-peach/70";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${name}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-[44px] items-center gap-2.5 rounded-full border border-ink/15 bg-white/80 py-1 pr-3 pl-1 shadow-sm backdrop-blur transition-all hover:border-ink/40 hover:shadow-md"
      >
        <UserAvatar name={name} src={avatar} size={36} className="ring-0" />
        <span className="max-w-[120px] truncate font-google-sans text-[16px] font-medium text-ink">{firstName}</span>
        <ChevronDown className={`size-4 text-ink transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open && (
        <div
          role="menu"
          className="animate-dropdown absolute top-full right-0 z-50 mt-3 w-72 rounded-[16px] bg-white p-2 shadow-card-strong ring-1 ring-black/5"
        >
          <div className="flex items-center gap-3 rounded-xl bg-peach/50 p-3">
            <UserAvatar name={name} src={avatar} size={48} />
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold text-heading">{name}</p>
              <p className="truncate text-[13px] text-muted">{email}</p>
            </div>
          </div>
          <div className="mt-2 space-y-0.5">
            <Link role="menuitem" href="/profile" className={item} onClick={close}>
              <UserRound className="size-[18px] text-coral" aria-hidden /> My profile
            </Link>
            <Link role="menuitem" href="/bookings" className={item} onClick={close}>
              <Luggage className="size-[18px] text-coral" aria-hidden /> My bookings
            </Link>
            <Link role="menuitem" href="/favorites" className={item} onClick={close}>
              <Heart className="size-[18px] text-coral" aria-hidden /> Favorites
            </Link>
            {isAdmin && (
              <Link role="menuitem" href="/admin" className={item} onClick={close}>
                <LayoutDashboard className="size-[18px] text-coral" aria-hidden /> Admin dashboard
              </Link>
            )}
          </div>
          <form action={logoutAction} className="mt-2 border-t border-line pt-2">
            <button role="menuitem" type="submit" className={`${item} w-full`}>
              <LogOut className="size-[18px] text-coral" aria-hidden /> Log out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
