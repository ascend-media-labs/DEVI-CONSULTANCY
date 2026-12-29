import {
  TestimonialCoverflow,
  type Testimonial,
} from "@/components/ui/testimonial-coverflow";
import { testimonialsData } from "./data";

export function Testimonials({
  isDedicatedPage = false,
}: {
  isDedicatedPage?: boolean;
}) {
  const items: Testimonial[] = testimonialsData.list.map((item) => ({
    id: String(item.id),
    quote: item.quote,
    name: item.author,
    role: item.role,
    initials: item.initials,
  }));

  return (
    <section
      id="testimonials"
      className="bg-[#0c3f50] py-4 sm:py-6 lg:py-8 section-glow-ambient scroll-mt-20 text-[#effaf8]"
    >
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Side Heading Header */}
        <div className="mb-4 sm:mb-5">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            {isDedicatedPage ? (
              <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                Testimonials
              </h1>
            ) : (
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                Testimonials
              </h2>
            )}
            <span className="text-[#cf9f8a] text-base sm:text-lg font-light">
              ·
            </span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
              {testimonialsData.sectionTitle}
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/90 max-w-2xl">
            {testimonialsData.subtitle}
          </p>
        </div>

        {/* 3D Coverflow Carousel */}
        <div className="mx-auto max-w-5xl">
          <TestimonialCoverflow
            items={items}
            title={testimonialsData.sectionTitle}
            defaultIndex={Math.min(1, items.length - 1)}
          />
        </div>
      </div>
    </section>
  );
}
