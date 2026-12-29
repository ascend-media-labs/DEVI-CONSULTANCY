import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Minus, ArrowUpRight, ArrowRight, X, Maximize2 } from "lucide-react";
import { services } from "./data";
import { trackEvent } from "@/lib/analytics";

export function Services({ isDedicatedPage = false }: { isDedicatedPage?: boolean }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [previewIndex, setPreviewIndex] = useState<number>(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);

  const handlePreview = (idx: number) => {
    if (idx === previewIndex) return;
    setPrevIndex(previewIndex);
    setPreviewIndex(idx);
  };

  useEffect(() => {
    const handleHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        const hash = window.location.hash.replace("#", "");
        if (hash.startsWith("service-")) {
          const idx = services.findIndex((s) => s.id === hash);
          if (idx !== -1) {
            setActiveIndex(idx);
            setPrevIndex(null);
            setPreviewIndex(idx);
          }
        }
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  return (
    <section
      id="services"
      className="bg-[#faf8f5] py-3 sm:py-4 scroll-mt-20 text-[#0b1c38]"
    >
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-14 lg:items-stretch">
          {/* Left Column: Eyebrow, Heading, Subtitle & Active Service Preview Image */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="shrink-0">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9e6b55]">
                <span className="h-[1px] w-7 bg-[#9e6b55]/70" />
                <span>Our Services</span>
              </div>

              {isDedicatedPage ? (
                <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-semibold tracking-tight leading-[1.08] text-[#0b1c38]">
                  Expertise at every stage
                </h1>
              ) : (
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-semibold tracking-tight leading-[1.08] text-[#0b1c38]">
                  Expertise at every stage
                </h2>
              )}

              <p className="mt-3.5 text-xs sm:text-sm text-[#475569] leading-relaxed max-w-md">
                Vastu-compliant architecture, robust structural engineering, precision bank valuations, and turnkey execution.
              </p>
            </div>

            {/* Preview Card of Active / Hovered Service — matches compact right column height */}
            <div className="mt-4 flex-1 relative min-h-[220px] sm:min-h-[240px] lg:min-h-0">
              {services.map((s, idx) => {
                const isActive = idx === previewIndex;
                const isPrev = idx === prevIndex && prevIndex !== previewIndex;
                return (
                  <div
                    key={s.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 overflow-hidden rounded-xl sm:rounded-2xl border border-[#1f4650] bg-[#09222c] shadow-[0_20px_44px_rgba(0,0,0,0.4)] will-change-transform ${isActive
                      ? "opacity-100 translate-y-0 scale-100 z-20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      : isPrev
                        ? "opacity-0 -translate-y-4 scale-[1.01] z-10 pointer-events-none transition-all duration-500 ease-out"
                        : "opacity-0 translate-y-10 scale-[0.98] z-0 pointer-events-none transition-none"
                      }`}
                  >
                    <img
                      src={s.image}
                      alt={`${s.title} in Karimnagar - Devi Consultancy Architects & Engineers`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09222c] via-[#09222c]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#ecd0c3]">
                          {String(idx + 1).padStart(2, "0")} · {s.title}
                        </span>
                        <p className="mt-0.5 text-xs text-[#cfe8e5]/85 line-clamp-1">
                          {s.text}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedService(s)}
                        className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#0c3f50]/90 border border-[#1f4650] px-2.5 py-1 text-[11px] font-semibold text-[#effaf8] hover:border-[#cf9f8a] hover:text-[#ecd0c3] transition-colors cursor-pointer"
                      >
                        <Maximize2 size={11} />
                        <span>Specs</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Numbered Accordion List (01 - 08) */}
          <div className="lg:col-span-7 flex flex-col justify-between border-t border-[#e5e0d8]">
            {services.map((s, idx) => {
              const isOpen = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={s.id}
                  id={s.id}
                  onMouseEnter={() => handlePreview(idx)}
                  onTouchStart={() => handlePreview(idx)}
                  onFocus={() => handlePreview(idx)}
                  className="border-b border-[#e5e0d8] scroll-mt-24 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      const next = isOpen ? null : idx;
                      setActiveIndex(next);
                      handlePreview(idx);
                      if (!isOpen) {
                        trackEvent("service_view", {
                          service_id: s.id,
                          service_title: s.title,
                        });
                      }
                    }}
                    className="group flex w-full items-center justify-between gap-4 py-3 sm:py-3.5 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-mono text-xs font-semibold text-[#9e6b55]">
                        {num}
                      </span>
                      <h3
                        className={`font-display text-lg sm:text-xl lg:text-[22px] font-medium tracking-tight transition-colors ${isOpen
                          ? "text-[#0c3f50]"
                          : "text-[#0b1c38] group-hover:text-[#0c3f50]"
                          }`}
                      >
                        {s.title}
                      </h3>
                    </div>

                    <span
                      className={`shrink-0 transition-colors ${isOpen
                        ? "text-[#0c3f50]"
                        : "text-[#475569] group-hover:text-[#0c3f50]"
                        }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-8 sm:pl-10 pr-2 pb-5 sm:pb-6 space-y-3.5 animate-fade-in">
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed max-w-xl">
                        {s.text}
                      </p>

                      {s.points && s.points.length > 0 && (
                        <ul className="flex flex-wrap gap-2 pt-0.5">
                          {s.points.map((pt, pIdx) => (
                            <li
                              key={pIdx}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#1f4650]/20 bg-[#09222c] px-3 py-1 text-[11px] font-medium text-[#effaf8]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#cf9f8a]" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap items-center gap-5 pt-1">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0c3f50] hover:text-[#9e6b55] transition-colors"
                        >
                          <span>Enquire about this service</span>
                          <ArrowUpRight size={14} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedService(s)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0b1c38] transition-colors cursor-pointer"
                        >
                          <Maximize2 size={12} />
                          <span>View Specifications</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071921]/80 p-2.5 sm:p-5 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl max-h-[94dvh] sm:max-h-[88vh] overflow-y-auto no-scrollbar rounded-[24px] sm:rounded-[32px] border border-[#1f4650] bg-[#0c3f50] text-[#effaf8] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] isolate"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close details"
              onClick={() => setSelectedService(null)}
              className="absolute right-3 top-3 sm:right-4 sm:top-4 z-30 grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-[#16414b] text-[#ecd0c3] hover:bg-[#cf9f8a] hover:text-[#0c3f50] transition-all cursor-pointer shadow-xs"
            >
              <X size={16} />
            </button>

            <div className="grid lg:grid-cols-12 items-stretch">
              <div className="relative h-28 sm:h-40 lg:h-auto lg:min-h-[220px] lg:col-span-5 bg-slate-950 overflow-hidden lg:rounded-l-[32px]">
                <img
                  src={selectedService.image}
                  alt={`${selectedService.title} in Karimnagar - Devi Consultancy`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09222c] via-[#09222c]/45 to-transparent" />
                <div className="absolute bottom-3 left-4 right-12 sm:bottom-5 sm:left-5 sm:right-5">
                  <span className="inline-flex items-center rounded-full bg-[#166079] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold text-[#ecd0c3] shadow-xs">
                    DEVI CONSULTANCY
                  </span>
                  <h3 className="mt-1 sm:mt-2 font-display text-lg sm:text-2xl font-bold text-white leading-tight">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-[2px] text-[#ecd0c3]">
                    Technical Overview
                  </h4>
                  <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-[#cfe8e5] leading-snug sm:leading-relaxed">
                    {selectedService.detailedText || selectedService.text}
                  </p>

                  {selectedService.deliverables && (
                    <div className="mt-2.5 sm:mt-4 rounded-xl sm:rounded-2xl bg-[#09222c] border border-[#1f4650] p-3 sm:p-4">
                      <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-[2px] text-[#ecd0c3] mb-1.5 sm:mb-2">
                        Deliverables &amp; Scope:
                      </h4>
                      <ul className="space-y-1 sm:space-y-1.5 text-[11px] sm:text-xs text-[#effaf8] leading-snug">
                        {selectedService.deliverables.map((d, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#cf9f8a] font-bold">◇</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-3 sm:mt-6 pt-3 sm:pt-4 border-t border-[#1f4650] flex items-center justify-end gap-2.5 sm:gap-3">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="rounded-full border border-[#1f4650] px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-semibold text-[#cfe8e5] hover:bg-[#16414b] cursor-pointer whitespace-nowrap"
                  >
                    Close
                  </button>
                  <Link
                    to="/contact"
                    onClick={() => setSelectedService(null)}
                    className="btn-petrol !py-1.5 !px-4 sm:!py-2 sm:!px-5 text-xs whitespace-nowrap"
                  >
                    Book Consultation
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
