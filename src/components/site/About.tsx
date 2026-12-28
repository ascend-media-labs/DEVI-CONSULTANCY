import { useEffect, useRef, useState } from "react";
import { Eye, Target, Phone, Mail, X, Briefcase, MessageCircle } from "lucide-react";
import { aboutData, consultants } from "./data";

function YearsCounter() {
  const target = new Date().getFullYear() - aboutData.establishedYear;
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1500, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return <span ref={ref}>{n}+</span>;
}

interface AboutProps {
  isDedicatedPage?: boolean;
}

export function About({ isDedicatedPage = false }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [selectedConsultant, setSelectedConsultant] = useState<(typeof consultants)[number] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedConsultant(null);
    };
    if (selectedConsultant) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedConsultant]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#0c3f50] py-4 sm:py-5 lg:py-6 section-glow-ambient scroll-mt-20 text-[#effaf8]"
    >
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Top Row: Narrative (Left) & Vision/Mission (Right) */}
        <div className="grid w-full items-start gap-5 lg:grid-cols-2 lg:gap-8">
          {/* Left Column: Eyebrow, Heading & Story */}
          <div
            className={`transition-all duration-1000 ease-out transform ${
              inView ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3 mb-1">
              {isDedicatedPage ? (
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                  About Us
                </h1>
              ) : (
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                  About Us
                </h2>
              )}
              <span className="text-[#cf9f8a] text-lg sm:text-xl font-light">·</span>
              <span className="font-display text-lg sm:text-xl lg:text-2xl text-[#cfe8e5] font-medium tracking-tight">
                Building better lives since 2000
              </span>
            </div>

            <div className="mt-3.5 space-y-2.5 text-sm sm:text-base leading-relaxed text-[#cfe8e5]/90 text-left">
              <p>
                Devi Consultancy is one of the leading construction and consulting firms in
                Karimnagar, recognized across Telangana for turning ideas into well-built,
                Vastu-compliant properties.
              </p>
              <p>
                From homes and hospitals to commercial complexes, convention halls and temple
                layouts, every project is delivered on time, within budget and to the highest quality
                standards.
              </p>
            </div>

            {/* Founded badge */}
            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl bg-[#09222c] border border-[#1f4650] px-4 py-2 shadow-sm">
              <span className="font-display text-2xl text-[#ecd0c3] font-normal">
                <YearsCounter />
              </span>
              <span className="text-xs text-[#cfe8e5] font-medium leading-tight">
                Years of engineering excellence
                <br />
                Established in {aboutData.establishedYear}
              </span>
            </div>
          </div>

          {/* Right Column: Vision & Mission Glass Cards */}
          <div
            className={`flex flex-col gap-3 sm:gap-3.5 transition-all duration-1000 delay-200 ease-out transform ${
              inView ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            {/* Vision */}
            <div className="glass-card !rounded-[20px] !border-l-[4px] !border-l-[#cf9f8a] p-4.5 sm:p-5 shadow-[0_12px_30px_rgba(0,0,0,0.3)] bg-[#09222c]/85 border-[#1f4650]">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#16414b] text-[#ecd0c3]">
                  <Eye size={16} />
                </div>
                <h3 className="font-display text-lg sm:text-xl text-[#ecd0c3]">Our Vision</h3>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#cfe8e5] text-left">
                {aboutData.vision}
              </p>
            </div>

            {/* Mission */}
            <div className="glass-card !rounded-[20px] !border-l-[4px] !border-l-[#cf9f8a] p-4.5 sm:p-5 shadow-[0_12px_30px_rgba(0,0,0,0.3)] bg-[#09222c]/85 border-[#1f4650]">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#16414b] text-[#ecd0c3]">
                  <Target size={16} />
                </div>
                <h3 className="font-display text-lg sm:text-xl text-[#ecd0c3]">Our Mission</h3>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#cfe8e5] text-left">
                {aboutData.mission}
              </p>
            </div>
          </div>
        </div>

        {/* Leadership Section */}
        <div id="team" className="mt-6 sm:mt-8 scroll-mt-24">
          <div className="mb-3 sm:mb-4">
            <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                Leadership
              </h2>
              <span className="text-[#cf9f8a] text-base sm:text-lg font-light">·</span>
              <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
                The experts behind every project
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/90 max-w-2xl">
              Decades of structural precision, government-approved valuations, and turnkey project delivery.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            {consultants.map((c) => (
              <div
                key={c.name}
                onClick={() => setSelectedConsultant(c)}
                className="glass-card group flex flex-col justify-between p-4.5 sm:p-5.5 text-center rounded-[24px] bg-[#09222c]/90 border border-[#1f4650] hover:border-[#cf9f8a]/50 shadow-[0_16px_36px_rgba(0,0,0,0.35)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
              >
                <div>
                  {/* Avatar with circular glowing ring */}
                  <div className="relative mx-auto mb-4 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border-4 border-[#0c3f50] shadow-[0_0_0_3px_#cf9f8a,0_12px_24px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={c.image}
                      alt={`${c.name} - ${c.role} at Devi Consultancy Karimnagar`}
                      width={112}
                      height={112}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <h3 className="font-display text-xl text-white transition-colors group-hover:text-[#ecd0c3]">
                    {c.name}
                  </h3>
                  <div className="mt-1 text-xs font-bold text-[#ecd0c3] tracking-wide uppercase">
                    {c.role}
                  </div>
                  <div className="mt-1 text-[11px] text-[#cfe8e5]/80 font-medium leading-snug">
                    {c.qualifications}
                  </div>

                  {c.bio && c.bio.length > 0 && (
                    <p className="mt-3 text-xs text-[#cfe8e5]/90 leading-relaxed line-clamp-3 text-left">
                      {c.bio[0]}
                    </p>
                  )}

                  {/* Highlights list with rose diamond bullet */}
                  {c.portfolio && (
                    <ul className="mt-4 text-left text-xs text-[#cfe8e5] space-y-1.5 border-t border-[#1f4650] pt-3">
                      {c.portfolio.slice(0, 4).map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="text-[#ecd0c3] font-bold">◇</span>
                          <span className="leading-snug">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-[#1f4650] flex items-center justify-center">
                  <span className="text-xs font-semibold text-[#ecd0c3] group-hover:underline">
                    View Full Profile &amp; Contact →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Consultant Details Modal in Pearl & Petrol Theme */}
      {selectedConsultant && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c3f50]/70 p-3 sm:p-5 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedConsultant(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative flex flex-col w-full max-w-4xl max-h-[88vh] sm:max-h-[85vh] rounded-[24px] sm:rounded-[28px] border border-[#1f4650] bg-[#0c3f50] text-[#effaf8] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.65)] isolate text-left overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 relative flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 sm:p-6 pb-4 sm:pb-4 border-b border-[#1f4650] bg-[#09222c]">
              {/* Close Button */}
              <button
                aria-label="Close details"
                onClick={() => setSelectedConsultant(null)}
                className="absolute right-4 top-4 z-30 grid h-8 w-8 place-items-center rounded-full bg-[#16414b] text-[#ecd0c3] hover:bg-[#cf9f8a] hover:text-[#0c3f50] transition-all cursor-pointer shadow-xs"
              >
                <X size={16} />
              </button>

              <div className="relative h-20 w-20 sm:h-22 sm:w-22 shrink-0 overflow-hidden rounded-full border-[3px] border-[#0c3f50] shadow-[0_0_0_2px_#cf9f8a,0_8px_16px_rgba(0,0,0,0.4)]">
                <img
                  src={selectedConsultant.image}
                  alt={selectedConsultant.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="text-center sm:text-left flex-1 min-w-0 pr-8">
                <span className="inline-flex items-center rounded-full bg-[#16414b] border border-[#bfe3e0]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#ecd0c3] uppercase tracking-wider">
                  {selectedConsultant.role}
                </span>
                <h3 className="mt-1 font-display text-xl sm:text-2xl text-white leading-tight">
                  {selectedConsultant.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#ecd0c3]">
                  {selectedConsultant.designation || selectedConsultant.role}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs font-medium text-[#cfe8e5]/80 leading-snug">
                  {selectedConsultant.qualifications}
                </p>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 py-4">
              <div className="grid gap-5 lg:grid-cols-12 items-start">
                <div className="lg:col-span-7 space-y-2.5">
                  <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-[#ecd0c3]">
                    Professional Background
                  </h4>
                  {selectedConsultant.bio?.map((paragraph, idx) => (
                    <p key={idx} className="text-xs sm:text-[13px] leading-relaxed text-[#cfe8e5]/90 text-left">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {selectedConsultant.portfolio && (
                  <div className="lg:col-span-5 rounded-2xl border border-[#1f4650] bg-[#09222c] p-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-[#ecd0c3] mb-2.5 flex items-center gap-2">
                      <Briefcase size={13} className="text-[#cf9f8a]" />
                      <span>{selectedConsultant.portfolioTitle || "Key Specializations:"}</span>
                    </h4>
                    <div className="space-y-1.5">
                      {selectedConsultant.portfolio.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#effaf8]">
                          <span className="text-[#ecd0c3] font-bold">◇</span>
                          <span className="leading-snug font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Fixed Action Buttons Footer: Never Cropped, Always Visible */}
            <div className="shrink-0 px-5 sm:px-6 py-3.5 sm:py-4 border-t border-[#1f4650] bg-[#09222c] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:${selectedConsultant.phone.replace(/\s/g, "")}`}
                  className="btn-petrol !py-2 !px-4 text-xs font-semibold"
                >
                  <Phone size={13} />
                  Call
                </a>
                <a
                  href={`mailto:${selectedConsultant.email}`}
                  className="btn-outline-petrol !py-2 !px-4 text-xs font-semibold"
                >
                  <Mail size={13} />
                  Email
                </a>
                <a
                  href={`https://wa.me/919440133003`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#20b858] transition-colors"
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </a>
              </div>
              <button
                onClick={() => setSelectedConsultant(null)}
                className="rounded-full border border-[#1f4650] px-5 py-2 text-xs font-semibold text-[#cfe8e5] hover:bg-[#16414b] hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
