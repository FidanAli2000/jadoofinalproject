import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";
import { AdminNav } from "@/components/admin/admin-nav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Jadoo Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-[#f8f7fc] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-line bg-white lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-6 py-5 lg:block">
          <Link href="/" aria-label="Back to site">
            <Image src="/images/logo.svg" alt="Jadoo" width={115} height={34} />
          </Link>
          <p className="mt-0 text-[12px] font-semibold tracking-wider text-muted uppercase lg:mt-2">Admin</p>
        </div>
        <AdminNav />
        <div className="hidden px-6 pt-6 text-[13px] text-muted lg:absolute lg:bottom-6 lg:block">
          <p className="font-semibold text-heading">{admin.name}</p>
          <p className="truncate">{admin.email}</p>
          <form action={logoutAction} className="mt-3">
            <button type="submit" className="font-semibold text-coral hover:underline">
              Log out
            </button>
          </form>
        </div>
      </aside>
      <main id="main" className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}
