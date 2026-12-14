import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { NavLinks } from "./nav-links";
import { LanguageMenu } from "./language-menu";
import { UserMenu } from "./user-menu";
import { MobileMenu } from "./mobile-menu";

export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className="relative z-30 pt-6 xl:pt-[47px]">
      <div className="container-design flex h-[40px] items-center px-5 sm:px-8 lg:px-10 xl:pr-[138.5px] xl:pl-[141px]">
        <Link href="/" aria-label="Jadoo home" className="shrink-0">
          <Image src="/images/logo.svg" alt="Jadoo" width={115} height={34} priority className="h-[34px] w-[115px]" />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center lg:flex xl:ml-[222px]">
          <NavLinks />
        </nav>

        <div className="ml-auto hidden items-center lg:flex xl:ml-[86px]">
          {user ? (
            <UserMenu name={user.name} email={user.email} avatar={user.avatar} isAdmin={user.role === "admin"} />
          ) : (
            <>
              <Link
                href="/login"
                className="font-google-sans text-[17px] leading-[22px] font-medium text-ink transition-colors hover:text-coral xl:w-[96px]"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="ml-8 flex h-[40px] w-[102px] items-center justify-center rounded-[5px] border border-ink font-google-sans text-[17px] leading-[22px] font-medium text-ink transition-colors hover:bg-ink hover:text-white xl:ml-0"
              >
                Sign up
              </Link>
            </>
          )}
          <LanguageMenu />
        </div>

        <MobileMenu
          user={
            user ? { name: user.name, email: user.email, avatar: user.avatar, isAdmin: user.role === "admin" } : null
          }
        />
      </div>
    </header>
  );
}
