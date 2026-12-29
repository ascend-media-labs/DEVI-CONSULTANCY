import { useEffect, useRef, useState } from "react";
import { Calendar, Building, Trophy } from "lucide-react";
import { achievements } from "./data";

const iconMap = [Calendar, Building, Trophy];

function CountUpValue({ value, active }: { value: string; active: boolean }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!match) return;
    if (!active) {
      setCount(0);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const duration = target <= 20 ? 900 : 1600;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo for smooth deceleration at the target number
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  if (!match) return <>{value}</>;
  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function Achievements({ isDedicatedPage = false }: { isDedicatedPage?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="relative overflow-hidden bg-gradient-to-br from-[#166079] to-[#0c3f50] py-3 sm:py-4 lg:py-5 text-[#effaf8] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] scroll-mt-20"
    >
      {/* Subtle ambient lighting glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#bfe3e0]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#ecd0c3]/15 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Side Heading Header */}
        <div className="mb-2.5 sm:mb-3">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            {isDedicatedPage ? (
              <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#bfe3e0] bg-clip-text text-transparent">
                Our Achievements
              </h1>
            ) : (
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#bfe3e0] bg-clip-text text-transparent">
                Our Achievements
              </h2>
            )}
            <span className="text-[#ecd0c3] text-base sm:text-lg font-light">·</span>
            <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
              Milestones that speak
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5] max-w-2xl">
            Decades of dedicated service in building consultancy, structural stability, and infrastructure.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {achievements.map((item, idx) => {
            const Icon = iconMap[idx] || Trophy;
            return (
              <div
                key={item.label}
                className="card-glow-dark group relative flex flex-col items-center rounded-[24px] border border-white/20 bg-white/10 p-5 sm:p-6 text-center backdrop-blur-md shadow-[0_16px_36px_rgba(0,0,0,0.2)] cursor-pointer"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-[#ecd0c3] mb-4">
                  <Icon size={24} />
                </div>
                <p className="font-display text-4xl sm:text-5xl font-normal text-white">
                  <CountUpValue value={item.value} active={inView} />
                </p>
                <h3 className="mt-2 font-display text-lg sm:text-xl text-[#ecd0c3]">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/80">
                  {item.subtext}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
