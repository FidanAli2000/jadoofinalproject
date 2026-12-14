import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden">
        <div className="absolute -top-40 -left-40 size-[480px] rounded-full bg-[#d5aee4]/25 blur-[120px]" />
        <div className="absolute -top-56 right-[-10%] h-[460px] w-[620px] rounded-full bg-peach blur-[60px]" />
      </div>
      <SiteHeader />
      <main id="main" className="flex-1 pb-24">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
