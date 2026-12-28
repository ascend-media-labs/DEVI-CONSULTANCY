import { Quote, Star } from "lucide-react";
import { testimonialsData } from "./data";

export function Testimonials({ isDedicatedPage = false }: { isDedicatedPage?: boolean }) {
  return (
    <section id="testimonials" className="bg-[#0c3f50] py-3 sm:py-4 lg:py-5 section-glow-ambient scroll-mt-20 text-[#effaf8]">
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Side Heading Header */}
        <div className="mb-2.5 sm:mb-3">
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
            <span className="text-[#cf9f8a] text-base sm:text-lg font-light">·</span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
              {testimonialsData.sectionTitle}
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/90 max-w-2xl">
            {testimonialsData.subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {testimonialsData.list.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between p-4.5 sm:p-5.5 rounded-[22px] hover:-translate-y-1.5 transition-all duration-300 bg-[#09222c]/90 border border-[#1f4650] hover:border-[#cf9f8a]/50 shadow-[0_16px_36px_rgba(0,0,0,0.35)] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-[#ecd0c3]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" stroke="none" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#ecd0c3]/40" />
                </div>
                <p className="text-sm leading-relaxed text-[#effaf8] text-left font-normal">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#1f4650] pt-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#1a6c88] to-[#0c3f50] text-xs font-bold text-[#ecd0c3] border border-[#cf9f8a]/30 shadow-xs">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base text-white">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#ecd0c3]">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
