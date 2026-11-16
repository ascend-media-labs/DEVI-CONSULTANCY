import {
  Briefcase,
  Sparkles,
  ShieldCheck,
  Coins,
  Clock,
  HeartHandshake,
  Headphones,
} from "lucide-react";
import { whyChooseUs } from "./data";

const iconMap = {
  Briefcase,
  Sparkles,
  ShieldCheck,
  Coins,
  Clock,
  HeartHandshake,
  Headphones,
};

const processSteps = [
  { step: "1", title: "Plan", desc: "Site study, approvals liaison and budget optimization." },
  { step: "2", title: "Design", desc: "Vastu-compliant architecture, structural engineering and refined interiors." },
  { step: "3", title: "Build", desc: "Rigorous quality-controlled execution and milestone tracking." },
  { step: "4", title: "Handover", desc: "A finished, ready-to-move space delivered on time and within budget." },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#0c3f50] py-3 sm:py-4 lg:py-5 overflow-hidden scroll-mt-20 text-[#effaf8]">
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Section 1: Our Process */}
        <div className="mb-2.5 sm:mb-3">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
              Our Process
            </h2>
            <span className="text-[#cf9f8a] text-base sm:text-lg font-light">·</span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
              Simple, transparent, reliable
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/90 max-w-2xl">
            A structured four-step journey turning your architectural vision into reality.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {processSteps.map((s) => (
            <div
              key={s.step}
              className="p-4.5 sm:p-5.5 text-center rounded-[22px] hover:-translate-y-1.5 transition-all duration-300 bg-[#09222c]/90 border border-[#1f4650] hover:border-[#cf9f8a]/50 shadow-[0_16px_36px_rgba(0,0,0,0.35)]"
            >
              {/* Number Circle in Rose Gradient */}
              <div className="mx-auto mb-3.5 grid h-12 w-12 sm:h-13 sm:w-13 place-items-center rounded-full bg-gradient-to-b from-[#e8c4b3] to-[#cf9f8a] text-[#3a1f14] font-display text-xl sm:text-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_18px_rgba(207,159,138,0.4)]">
                {s.step}
              </div>
              <h3 className="font-display text-lg sm:text-xl text-white">{s.title}</h3>
              <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Section 2: Why Choose Us Reasons Marquee */}
        <div className="mt-4 sm:mt-5">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3 mb-2 sm:mb-2.5">
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
              Why Choose Us
            </h2>
            <span className="text-[#cf9f8a] text-base sm:text-lg font-light">·</span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
              Committed to Quality, Precision &amp; Trust
            </span>
          </div>

          <div className="relative w-full overflow-hidden">
            {/* Edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c3f50] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0c3f50] to-transparent" />

            <div className="flex animate-marquee-left hover:[animation-play-state:paused] gap-5 py-3">
              {[...whyChooseUs, ...whyChooseUs].map((item, idx) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap] || ShieldCheck;
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className="w-[290px] shrink-0 p-5 rounded-[22px] bg-[#09222c]/90 border border-[#1f4650] hover:border-[#cf9f8a]/50 shadow-[0_16px_36px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-all cursor-pointer"
                  >
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#16414b] text-[#ecd0c3] mb-3">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display text-lg text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#cfe8e5]/90 text-left">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
