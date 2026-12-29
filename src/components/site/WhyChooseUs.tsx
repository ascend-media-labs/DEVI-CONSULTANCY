import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Briefcase,
  Sparkles,
  ShieldCheck,
  Coins,
  Clock,
  HeartHandshake,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { images, whyChooseUs } from "./data";
import processPlanImg from "@/assets/process-plan.jpg";
import processDesignImg from "@/assets/process-design.jpg";
import processBuildImg from "@/assets/process-build.jpg";
import processHandoverImg from "@/assets/process-handover.jpg";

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
  {
    step: "01",
    title: "Plan",
    desc: "Site study, approvals liaison and budget optimization.",
    image: processPlanImg,
  },
  {
    step: "02",
    title: "Design",
    desc: "Vastu-compliant architecture, structural engineering and refined interiors.",
    image: processDesignImg,
  },
  {
    step: "03",
    title: "Build",
    desc: "Rigorous quality-controlled execution and milestone tracking.",
    image: processBuildImg,
  },
  {
    step: "04",
    title: "Handover",
    desc: "A finished, ready-to-move space delivered on time and within budget.",
    image: processHandoverImg,
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#faf8f5] py-3 sm:py-4 overflow-hidden scroll-mt-20 text-[#0b1c38]">
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Section 1: Our Process — Premium Horizontal Banner Card */}
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-[#1f4650] bg-[#09222c]/95 shadow-[0_24px_54px_rgba(0,0,0,0.45)]">
          {/* Subtle ambient glows */}
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#166079]/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-[#cf9f8a]/15 blur-3xl" />

          <div className="relative grid lg:grid-cols-12 items-stretch">
            {/* Left Intro + Blended Architectural Visual */}
            <div className="relative lg:col-span-5 p-6 sm:p-8 lg:py-9 lg:pl-9 lg:pr-2 flex flex-col justify-between overflow-hidden">
              {/* Architectural Building Accent shifted slightly left with smooth left & right edge fades */}
              <div className="pointer-events-none absolute inset-y-0 right-4 sm:right-6 w-[56%] hidden sm:block overflow-hidden opacity-45">
                <img
                  src={images.commercial}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#09222c] via-[#09222c]/35 to-[#09222c]" />
              </div>

              <div className="relative z-10 max-w-xs xl:max-w-sm">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#cf9f8a]">
                  <span className="h-[1px] w-6 bg-[#cf9f8a]/80" />
                  <span>Our Process</span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-[1.12] bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                  Simple, Transparent, Reliable
                </h2>

                <p className="mt-2.5 text-xs sm:text-sm text-[#cfe8e5]/90 leading-relaxed">
                  A structured four-step journey turning your architectural vision into reality.
                </p>

                <div className="mt-5">
                  <Link
                    to="/services"
                    className="btn-petrol inline-flex items-center gap-2 !py-2.5 !px-5 text-xs sm:text-sm"
                  >
                    <span>Our Approach</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right 4-Step Connected 3D Orb Timeline */}
            <div className="relative lg:col-span-7 px-6 pb-7 pt-6 sm:px-8 sm:pb-8 lg:py-9 lg:pl-2 lg:pr-8 flex items-center">
              <div className="relative w-full grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-5 xl:gap-7">
                {/* Animated Process-to-Process Connector Track (desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute top-11 left-[13%] right-[13%] h-[2px] overflow-hidden rounded-full bg-[#1f4650]"
                >
                  {/* Base subtle gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#cf9f8a]/25 via-[#bfe3e0]/35 to-[#cf9f8a]/25" />
                  {/* Live traveling energy beam from Step 01 -> 04 */}
                  <motion.div
                    className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#ecd0c3] to-[#bfe3e0] shadow-[0_0_12px_rgba(191,227,224,0.95)]"
                    animate={{ left: ["-35%", "105%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.6,
                      ease: "easeInOut",
                    }}
                  />
                </div>

                {/* Glowing Connector Nodes between Orbs */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:flex items-center justify-between absolute top-[41px] left-[24%] right-[24%]"
                >
                  {[0, 1, 2].map((dotIdx) => (
                    <motion.span
                      key={dotIdx}
                      className="h-2 w-2 rounded-full bg-[#bfe3e0]"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.45, 1, 0.45],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3.6,
                        delay: dotIdx * 0.85 + 0.35,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>

                {processSteps.map(({ step, title, desc, image }, idx) => (
                  <div
                    key={step}
                    className="group relative flex flex-col items-center text-center"
                  >
                    {/* 3D Glassmorphic Orb Base + 3D Pop-Out Icon Outside Round Border on Hover */}
                    <div className="relative z-10 h-21 w-21 sm:h-22 sm:w-22 rounded-full p-[2px] bg-gradient-to-br from-[#bfe3e0]/50 via-[#1f4650] to-[#cf9f8a]/40 shadow-[0_14px_28px_rgba(0,0,0,0.45)] transition-shadow duration-300 group-hover:shadow-[0_18px_36px_rgba(191,227,224,0.3)]">
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1 rounded-full border border-[#ecd0c3]/60"
                        animate={{
                          opacity: [0, 0.75, 0],
                          scale: [0.96, 1.06, 0.96],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 3.6,
                          delay: idx * 0.85,
                          ease: "easeInOut",
                        }}
                      />
                      {/* Stationary Round Orb Pedestal */}
                      <div className="relative h-full w-full rounded-full bg-[#09222c]">
                        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/10 via-transparent to-black/30" />
                        {/* Clipped base image at rest, pops OUT above the round border on hover/touch */}
                        <div className="relative h-full w-full rounded-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:overflow-visible group-active:overflow-visible">
                          <img
                            src={image}
                            alt={`${title} - Devi Consultancy 4-Step Process`}
                            loading="lazy"
                            decoding="async"
                            style={{
                              WebkitMaskImage:
                                "radial-gradient(circle at center, #000 54%, transparent 74%)",
                              maskImage:
                                "radial-gradient(circle at center, #000 54%, transparent 74%)",
                            }}
                            className="h-full w-full object-cover scale-110 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-4 group-hover:scale-[1.34] group-hover:drop-shadow-[0_18px_22px_rgba(0,0,0,0.8)] group-active:-translate-y-4 group-active:scale-[1.34]"
                          />
                        </div>
                      </div>
                    </div>

                    <span className="mt-3 text-[11px] font-bold tracking-[0.18em] text-[#cf9f8a]">
                      {step}
                    </span>
                    <h3 className="mt-0.5 font-display text-base sm:text-lg font-semibold text-white group-hover:text-[#ecd0c3] transition-colors">
                      {title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-[#cfe8e5]/85 leading-relaxed max-w-[195px]">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Why Choose Us Reasons Marquee */}
        <div className="mt-5 sm:mt-6">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3 mb-2 sm:mb-2.5">
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0b1c38]">
              Why Choose Us
            </h2>
            <span className="text-[#9e6b55] text-base sm:text-lg font-light">·</span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#0c3f50] font-medium tracking-tight">
              Committed to Quality, Precision &amp; Trust
            </span>
          </div>

          <div className="relative w-full overflow-hidden">
            {/* Edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#faf8f5] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#faf8f5] to-transparent" />

            <div className="flex animate-marquee-left hover:[animation-play-state:paused] gap-5 py-3">
              {[...whyChooseUs, ...whyChooseUs].map((item, idx) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap] || ShieldCheck;
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className="w-[290px] shrink-0 p-5 rounded-[22px] bg-[#09222c]/90 border border-[#1f4650] hover:border-[#cf9f8a]/70 shadow-[0_16px_36px_rgba(0,0,0,0.35)] hover:shadow-[0_22px_44px_rgba(0,0,0,0.48)] transition-all cursor-pointer"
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
