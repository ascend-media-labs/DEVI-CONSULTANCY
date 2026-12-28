import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  DraftingCompass,
  Building2,
  Layers,
  FileSpreadsheet,
  ClipboardCheck,
  HardHat,
  Compass,
  KeyRound,
  Check,
  X,
  ArrowRight,
  Maximize2,
} from "lucide-react";
import { services } from "./data";
import { trackEvent } from "@/lib/analytics";

const iconMap = {
  DraftingCompass,
  Building2,
  Layers,
  FileSpreadsheet,
  ClipboardCheck,
  HardHat,
  Compass,
  KeyRound,
};

type ServiceCategory = "All" | "Design" | "Engineering" | "Valuation" | "Construction";

export function Services({ isDedicatedPage = false }: { isDedicatedPage?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handleHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        const hash = window.location.hash.replace("#", "");
        if (hash.startsWith("service-")) {
          setHighlightedId(hash);
          clearTimeout(timer);
          timer = setTimeout(() => setHighlightedId(null), 3500);
        }
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  const getCategoryForService = (id: string): ServiceCategory => {
    if (id.includes("architectural") || id.includes("interior")) return "Design";
    if (id.includes("structural") || id.includes("planning") || id.includes("surveying")) return "Engineering";
    if (id.includes("estimation") || id.includes("valuation")) return "Valuation";
    if (id.includes("management") || id.includes("turnkey")) return "Construction";
    return "Engineering";
  };

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((s) => getCategoryForService(s.id) === activeCategory);

  return (
    <section id="services" className="bg-[#0c3f50] py-3 sm:py-4 lg:py-5 section-glow-ambient scroll-mt-20 text-[#effaf8]">
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Side Heading Header */}
        <div className="mb-2.5 sm:mb-3">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            {isDedicatedPage ? (
              <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                Our Services
              </h1>
            ) : (
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                Our Services
              </h2>
            )}
            <span className="text-[#cf9f8a] text-base sm:text-lg font-light">·</span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
              Expertise for every stage
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/90 max-w-2xl">
            Vastu-compliant architecture, robust structural engineering, precision bank valuations, and turnkey execution.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-2.5 mb-3 sm:mb-3.5">
          {(["All", "Design", "Engineering", "Valuation", "Construction"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${activeCategory === cat
                ? "bg-gradient-to-b from-[#1a6c88] to-[#09222c] text-[#ecd0c3] border border-[#cf9f8a]/50 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                : "bg-[#09222c]/80 text-[#cfe8e5] border border-[#1f4650] hover:bg-[#16414b] hover:text-[#ecd0c3]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid gap-5 lg:gap-6 xl:gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap] || Building2;
            const isHighlighted = highlightedId === s.id;
            const categoryName = getCategoryForService(s.id);

            return (
              <article
                key={s.title}
                id={s.id}
                onClick={() => {
                  setSelectedService(s);
                  trackEvent("service_view", { service_id: s.id, service_title: s.title });
                }}
                className={`group relative flex flex-col justify-between p-5 sm:p-6 rounded-[28px] bg-[#09222c]/90 border border-[#1f4650] hover:border-[#cf9f8a]/50 shadow-[0_16px_36px_rgba(0,0,0,0.35)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.5)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer scroll-mt-24 isolate overflow-hidden ${isHighlighted
                  ? "border-[#cf9f8a] ring-4 ring-[#ecd0c3]/40 shadow-[0_0_35px_rgba(207,159,138,0.5)]"
                  : ""
                  }`}
              >
                <div>
                  {/* Top Photo Frame with Icon Overlay */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-slate-950 shadow-inner">
                    <img
                      src={s.image}
                      alt={`${s.title} in Karimnagar - Devi Consultancy Architects & Engineers`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09222c] via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

                    {/* Floating Category Pill */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0c3f50]/90 backdrop-blur-md border border-[#1f4650] text-[11px] font-semibold text-white tracking-wide shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#cf9f8a]" />
                        {categoryName}
                      </span>
                    </div>

                    {/* Floating Icon Badge */}
                    <div className="absolute bottom-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-2xl bg-[#0c3f50]/95 text-[#ecd0c3] shadow-md border border-[#1f4650] group-hover:bg-[#16414b] group-hover:text-white transition-all duration-300 group-hover:scale-105">
                      <Icon size={19} />
                    </div>

                    {/* Hover Overlay with Action Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0c3f50]/95 border border-[#1f4650] px-3.5 py-1.5 text-xs font-bold text-[#ecd0c3] shadow-lg">
                        <Maximize2 size={13} /> View Specifications
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="pt-4 sm:pt-5">
                    <h3 className="font-display text-xl xl:text-2xl text-white font-normal tracking-tight group-hover:text-[#ecd0c3] transition-colors leading-snug line-clamp-1">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#cfe8e5]/90 leading-relaxed line-clamp-2 text-left h-10">
                      {s.text}
                    </p>

                    {/* Key Specifications / Bullet Points */}
                    <ul className="mt-4 space-y-2 text-xs text-[#cfe8e5] min-h-[84px] flex flex-col justify-start">
                      {s.points?.slice(0, 3).map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#16414b] text-[#ecd0c3] text-[10px] font-bold">
                            ✓
                          </span>
                          <span className="leading-snug text-[#effaf8]">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-5 pt-3.5 border-t border-[#1f4650] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#ecd0c3] group-hover:text-white transition-colors">
                    Explore full specifications
                  </span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#16414b] text-[#ecd0c3] group-hover:bg-[#cf9f8a] group-hover:text-[#0c3f50] transition-all duration-300 group-hover:translate-x-1 shadow-xs">
                    <ArrowRight size={13} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Signature Service Banner (.ft from reference design) */}
        <div className="mt-4 sm:mt-5">
          <div className="relative rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#1a6c88] to-[#0c3f50] p-5 sm:p-7 lg:p-9 text-[#effaf8] shadow-[0_24px_50px_rgba(12,63,80,0.25)] overflow-hidden isolate">
            {/* Ambient glass highlight */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 items-center relative z-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[3px] text-[#ecd0c3]">
                  Signature Service
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                  Interiors that feel <em className="not-italic text-[#ecd0c3]">effortlessly calm</em>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#cfe8e5] leading-relaxed max-w-xl">
                  Our interior designers work alongside our structural engineers, so every space is
                  Vastu-compliant, practical and beautifully finished.
                </p>
                <div className="mt-6">
                  <Link to="/contact" className="btn-rose">
                    Plan My Interiors
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <ul className="space-y-3.5 border-t lg:border-t-0 lg:border-l border-[#ecd0c3]/25 pt-6 lg:pt-0 lg:pl-8 text-sm sm:text-base text-[#effaf8]">
                <li className="flex items-start gap-3">
                  <span className="text-[#ecd0c3] font-bold">◇</span>
                  <span>Bespoke space planning and functional zoning</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ecd0c3] font-bold">◇</span>
                  <span>Designer false ceilings and ambient lighting</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ecd0c3] font-bold">◇</span>
                  <span>Contemporary facade elevation and cladding</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ecd0c3] font-bold">◇</span>
                  <span>Premium material and hardware specifications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Service Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071921]/80 p-3 sm:p-5 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl max-h-[86vh] overflow-y-auto rounded-[28px] sm:rounded-[32px] border border-[#1f4650] bg-[#0c3f50] text-[#effaf8] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] isolate"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close details"
              onClick={() => setSelectedService(null)}
              className="absolute right-4 top-4 z-30 grid h-9 w-9 place-items-center rounded-full bg-[#16414b] text-[#ecd0c3] hover:bg-[#cf9f8a] hover:text-[#0c3f50] transition-all cursor-pointer shadow-xs"
            >
              <X size={18} />
            </button>

            <div className="grid lg:grid-cols-12 items-stretch">
              <div className="relative min-h-[220px] lg:col-span-5 bg-slate-950 overflow-hidden lg:rounded-l-[32px]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09222c] via-[#09222c]/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-flex items-center rounded-full bg-[#166079] px-3 py-1 text-xs font-bold text-[#ecd0c3] shadow-xs">
                    DEVI CONSULTANCY
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#ecd0c3]">
                    Technical Overview
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#cfe8e5] leading-relaxed">
                    {selectedService.detailedText || selectedService.text}
                  </p>

                  {selectedService.deliverables && (
                    <div className="mt-4 rounded-2xl bg-[#09222c] border border-[#1f4650] p-4">
                      <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#ecd0c3] mb-2">
                        Deliverables &amp; Scope:
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#effaf8]">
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

                <div className="mt-6 pt-4 border-t border-[#1f4650] flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="rounded-full border border-[#1f4650] px-5 py-2 text-xs font-semibold text-[#cfe8e5] hover:bg-[#16414b] cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    to="/contact"
                    onClick={() => setSelectedService(null)}
                    className="btn-petrol !py-2 !px-5 text-xs"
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
