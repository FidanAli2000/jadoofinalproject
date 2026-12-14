import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function AdminTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-volkhov text-[32px] font-bold text-heading">{title}</h1>
        {description && <p className="mt-1 text-[15px] text-body">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function AdminButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-yellow px-5 font-google-sans text-[16px] font-medium text-white hover:bg-[#e09a00]"
    >
      {children}
    </Link>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-[18px] bg-white shadow-card ring-1 ring-black/[0.04]", className)}>{children}</div>;
}

export function Notice({ tone = "ok", children }: { tone?: "ok" | "error"; children: ReactNode }) {
  return (
    <p
      role={tone === "ok" ? "status" : "alert"}
      className={cn(
        "mb-6 rounded-[12px] px-4 py-3 text-[14px] font-medium",
        tone === "ok" ? "bg-teal/10 text-teal" : "bg-coral/10 text-coral",
      )}
    >
      {children}
    </p>
  );
}

export const th = "px-4 py-3 text-left text-[12px] font-semibold tracking-wide text-muted uppercase";
export const td = "px-4 py-3 text-[14px] text-heading align-middle";
