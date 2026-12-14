import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Hero } from "@/components/landing/hero";
import { Services } from "@/components/landing/services";
import { TopDestinations } from "@/components/landing/top-destinations";
import { BookTrip } from "@/components/landing/book-trip";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { PartnerLogos } from "@/components/landing/partner-logos";
import { Subscribe } from "@/components/landing/subscribe";

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0">
        <div className="container-design relative">
          <img
            src="/images/hero-decore.svg"
            alt=""
            className="absolute top-[-209.8px] left-[-570px] hidden h-[933.42px] w-[2072.31px] max-w-none lg:block"
          />
        </div>
      </div>

      <SiteHeader />
      <main id="main">
        <Hero />
        <Services />
        <TopDestinations />
        <BookTrip />
        <TestimonialsSection />
        <PartnerLogos />
        <Subscribe />
      </main>
      <SiteFooter />
    </div>
  );
}
