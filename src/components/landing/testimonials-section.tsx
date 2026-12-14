import { getTestimonials } from "@/lib/data";
import { TestimonialsCarousel } from "./testimonials";

export async function TestimonialsSection() {
  const reviews = await getTestimonials();

  return (
    <section aria-labelledby="testimonials-title" className="relative">
      <div className="container-design relative px-5 pt-24 sm:px-8 lg:px-10 xl:h-[556px] xl:px-0 xl:pt-[200px]">
        <div className="relative flex flex-col xl:block xl:h-[356px]">
          <div className="xl:absolute xl:top-[9px] xl:left-[186px]">
            <p className="text-[18px] leading-[27px] font-semibold text-body uppercase">Testimonials</p>
            <h2
              id="testimonials-title"
              className="mt-2 font-volkhov text-[34px] leading-tight font-bold text-heading capitalize sm:text-[50px] xl:mt-[8px] xl:leading-[65px] xl:whitespace-nowrap"
            >
              <span className="xl:block">What people say </span>
              <span className="xl:block">about Us.</span>
            </h2>
          </div>
          <div className="mt-6 flex flex-col xl:mt-0 xl:block">
            <TestimonialsCarousel
              items={reviews.map((r) => ({
                id: r.id,
                authorName: r.authorName,
                authorTitle: r.authorTitle,
                avatar: r.avatar,
                content: r.content,
              }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
