import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ChevronUp, ArrowUpRight, Sparkles, Clock } from "lucide-react";
import { contact, navLinks, services } from "./data";
import { Logo } from "./Logo";
import { trackEvent } from "@/lib/analytics";

const socialLinks = [
  {
    name: "Facebook",
    href: contact.facebook,
    btnClass: "bg-[#1877F2] border border-[#1877F2] text-white shadow-[0_4px_14px_rgba(24,119,242,0.4)] hover:brightness-110 hover:shadow-[0_0_20px_rgba(24,119,242,0.65)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: contact.instagram,
    btnClass: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] border border-transparent text-white shadow-[0_4px_14px_rgba(225,48,108,0.4)] hover:brightness-110 hover:shadow-[0_0_20px_rgba(225,48,108,0.65)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4.5 w-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${contact.whatsapp}`,
    btnClass: "bg-[#25D366] border border-[#25D366] text-white shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:brightness-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.65)]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.95.556 3.774 1.517 5.322L2 22l4.81-1.474a10.007 10.007 0 0 0 5.221 1.463c5.536 0 10.031-4.495 10.031-10.031C22.062 6.495 17.567 2 12.031 2zm0 18.283c-1.637 0-3.172-.452-4.493-1.236l-.322-.191-3.332 1.022 1.042-3.25-.21-.334A8.24 8.24 0 0 1 3.75 12.03c0-4.566 3.715-8.281 8.281-8.281 4.566 0 8.281 3.715 8.281 8.281 0 4.566-3.715 8.283-8.281 8.283zm4.539-6.208c-.249-.124-1.472-.726-1.7-.809-.228-.083-.394-.124-.56.124-.166.249-.643.809-.788.975-.145.166-.29.187-.539.062-.249-.124-1.052-.388-2.003-1.237-.74-.66-1.24-1.475-1.385-1.724-.145-.249-.015-.383.109-.507.112-.111.249-.29.373-.435.124-.145.166-.249.249-.415.083-.166.041-.311-.021-.435-.062-.124-.56-1.349-.768-1.847-.202-.485-.407-.419-.56-.427l-.477-.008c-.166 0-.436.062-.664.311-.228.249-.871.851-.871 2.075s.892 2.407 1.017 2.573c.124.166 1.755 2.68 4.252 3.758.594.257 1.058.41 1.42.525.597.19 1.14.163 1.57.099.479-.072 1.472-.602 1.68-1.183.207-.581.207-1.079.145-1.183-.062-.104-.228-.166-.477-.29z" />
      </svg>
    ),
  },
];

export function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const updateSpotlight = (clientX: number, clientY: number) => {
    const rect = wordmarkRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true,
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    updateSpotlight(e.clientX, e.clientY);
  };

  const handleTouch = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateSpotlight(touch.clientX, touch.clientY);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = navLinks.filter((l) => l.id !== "testimonials");

  return (
    <footer
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      onTouchStart={handleTouch}
      onTouchMove={handleTouch}
      onTouchEnd={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden bg-gradient-to-b from-[#09222c] via-[#071921] to-[#030d12] text-[#cfe8e5]"
    >
      {/* Top glowing gradient border line */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#bfe3e0]/50 to-transparent" />

      {/* Ambient glowing atmosphere light orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-[#166079]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-12 h-96 w-96 rounded-full bg-[#cf9f8a]/10 blur-3xl" />

      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] pl-5 pr-20 sm:pl-8 sm:pr-24 lg:pl-10 lg:pr-24 xl:pl-12 xl:pr-24 pt-5 sm:pt-6 lg:pt-7 pb-5 sm:pb-5">
        {/* Main Grid: Left 9 Cols (3 Info Columns + Glassy Wordmark) + Right 3 Cols (Direct Contact) */}
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-6 items-start">
          <div className="lg:col-span-9 flex flex-col justify-between gap-4 sm:gap-5">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-9 lg:gap-6 items-start">
              {/* Brand Column (Col Span 4) */}
              <div className="space-y-2.5 lg:col-span-4">
                <Link to="/" className="inline-flex items-center gap-3 group cursor-pointer">
                  <div className="relative h-12 w-12 sm:h-13 sm:w-13 rounded-full border-2 border-[#bfe3e0]/40 p-0.5 shadow-[0_0_24px_rgba(191,227,224,0.3)] bg-[#0c3f50]/80 transition-transform duration-300 group-hover:scale-105">
                    <Logo className="h-full w-full rounded-full" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-xl sm:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] tracking-wide">
                      Devi Consultancy
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[1.5px] text-[#cf9f8a]">
                      Architects, Engineers, Builders, Valuers
                    </span>
                  </div>
                </Link>

                {/* Credibility Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16414b]/60 border border-[#bfe3e0]/30 text-[10px] font-bold tracking-[1.5px] text-[#bfe3e0] uppercase backdrop-blur-md">
                  <Sparkles size={11} className="text-[#cf9f8a]" />
                  <span>Established 2000 · 26+ Years</span>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[#9fbcc2] text-left max-w-sm">
                  Architects, Structural Engineers, Builders &amp; IBBI Registered Valuers. Delivering Vastu-compliant, turnkey engineering excellence across Telangana.
                </p>

                {/* Social Channels */}
                <div className="pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#ecd0c3] mb-2">
                    Official Channels
                  </p>
                  <div className="flex items-center gap-2.5">
                    {socialLinks.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        className={`grid h-10 w-10 place-items-center rounded-xl shadow-md transition-all duration-300 hover:-translate-y-1 ${s.btnClass}`}
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Navigation (Col Span 2) */}
              <div className="space-y-2.5 lg:col-span-2">
                <h4 className="flex items-center gap-2 font-display text-sm sm:text-base font-semibold uppercase tracking-[2px] text-[#ecd0c3]">
                  <span className="text-[#cf9f8a] text-xs">◇</span>
                  Explore
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm">
                  {footerLinks.map((l) => (
                    <li key={l.id}>
                      <Link
                        to={l.path}
                        className="group flex items-center gap-1.5 text-[#9fbcc2] hover:text-[#eaf6f4] transition-all duration-200 hover:translate-x-1"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#cf9f8a] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span>{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Services (Col Span 3) */}
              <div className="space-y-2.5 lg:col-span-3">
                <h4 className="flex items-center gap-2 font-display text-sm sm:text-base font-semibold uppercase tracking-[2px] text-[#ecd0c3]">
                  <span className="text-[#cf9f8a] text-xs">◇</span>
                  Core Services
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm">
                  {services.slice(0, 5).map((s) => (
                    <li key={s.id}>
                      <Link
                        to="/services"
                        className="group flex items-center gap-1.5 text-[#9fbcc2] hover:text-[#eaf6f4] transition-all duration-200 hover:translate-x-1"
                      >
                        <span className="text-[#cf9f8a] text-[10px] leading-none">◇</span>
                        <span className="line-clamp-1">{s.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Compact Capital Glassy Blur Wordmark with Text-Only Light Focus Effect */}
            <div
              ref={wordmarkRef}
              className="relative flex w-full items-center justify-center lg:justify-end lg:pr-4 py-1 select-none cursor-default"
            >
              <div className="relative inline-block text-center">
                {/* Soft frosted blur layer */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 font-display text-2xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[52px] 2xl:text-[58px] font-extrabold uppercase tracking-[0.14em] text-[#bfe3e0]/20 blur-[3px] whitespace-nowrap"
                >
                  DEVI CONSULTANCY
                </span>
                {/* Glassy text + cursor-following light focus clipped ONLY to the text */}
                <span
                  className="relative font-display text-2xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[52px] 2xl:text-[58px] font-extrabold uppercase tracking-[0.14em] whitespace-nowrap bg-clip-text text-transparent transition-all duration-150"
                  style={{
                    backgroundImage: spotlight.active
                      ? `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255,255,255,0.98), rgba(191,227,224,0.72) 45%, rgba(255,255,255,0.16) 85%)`
                      : "linear-gradient(to bottom, rgba(255,255,255,0.42), rgba(191,227,224,0.22), rgba(255,255,255,0.08))",
                  }}
                >
                  DEVI CONSULTANCY
                </span>
              </div>
            </div>
          </div>

          {/* Luxury Contact Card (Col Span 3) */}
          <div className="lg:col-span-3">
            <div className="rounded-[22px] p-4 border border-[#1f4650] bg-[#0c2a34]/70 backdrop-blur-md shadow-[0_16px_36px_rgba(0,0,0,0.35)] space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#1f4650] pb-2">
                <span className="text-xs font-bold uppercase tracking-[2px] text-[#ecd0c3]">
                  Direct Contact
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#25D366]">
                  <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
                  Available
                </span>
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#16414b] text-[#bfe3e0]">
                    <MapPin size={13} />
                  </div>
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9fbcc2] hover:text-[#eaf6f4] leading-relaxed text-xs transition-colors"
                  >
                    {contact.address} ({contact.landmark})
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#16414b] text-[#bfe3e0]">
                    <Clock size={13} />
                  </div>
                  <span className="text-xs text-[#9fbcc2]">
                    Timings: {contact.timings}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#16414b] text-[#bfe3e0]">
                    <Phone size={13} />
                  </div>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    onClick={() => trackEvent("phone_click", { location: "footer" })}
                    className="text-xs sm:text-sm font-semibold text-[#eaf6f4] hover:text-[#bfe3e0] transition-colors"
                  >
                    {contact.phone.startsWith("+91") ? contact.phone : `+91 ${contact.phone}`}
                  </a>
                </div>

                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#16414b] text-[#bfe3e0]">
                    <Mail size={13} />
                  </div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="min-w-0 flex-1 text-[11px] sm:text-xs text-[#9fbcc2] hover:text-[#eaf6f4] transition-colors break-all leading-snug"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Instant WhatsApp Button */}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#25D366] to-[#1ebe5d] text-white text-xs font-bold shadow-[0_6px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_24px_rgba(37,211,102,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.95.556 3.774 1.517 5.322L2 22l4.81-1.474a10.007 10.007 0 0 0 5.221 1.463c5.536 0 10.031-4.495 10.031-10.031C22.062 6.495 17.567 2 12.031 2zm0 18.283c-1.637 0-3.172-.452-4.493-1.236l-.322-.191-3.332 1.022 1.042-3.25-.21-.334A8.24 8.24 0 0 1 3.75 12.03c0-4.566 3.715-8.281 8.281-8.281 4.566 0 8.281 3.715 8.281 8.281 0 4.566-3.715 8.283-8.281 8.283zm4.539-6.208c-.249-.124-1.472-.726-1.7-.809-.228-.083-.394-.124-.56.124-.166.249-.643.809-.788.975-.145.166-.29.187-.539.062-.249-.124-1.052-.388-2.003-1.237-.74-.66-1.24-1.475-1.385-1.724-.145-.249-.015-.383.109-.507.112-.111.249-.29.373-.435.124-.145.166-.249.249-.415.083-.166.041-.311-.021-.435-.062-.124-.56-1.349-.768-1.847-.202-.485-.407-.419-.56-.427l-.477-.008c-.166 0-.436.062-.664.311-.228.249-.871.851-.871 2.075s.892 2.407 1.017 2.573c.124.166 1.755 2.68 4.252 3.758.594.257 1.058.41 1.42.525.597.19 1.14.163 1.57.099.479-.072 1.472-.602 1.68-1.183.207-.581.207-1.079.145-1.183-.062-.104-.228-.166-.477-.29z" />
                </svg>
                <span>Instant Consultation</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back To Top */}
        <div className="mt-4 sm:mt-5 pt-3 border-t border-[#1f4650]/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9fbcc2]/85">
          <p className="text-center sm:text-left leading-relaxed">
            © 2026 <span className="font-semibold text-[#eaf6f4]">Devi Consultancy</span>. All rights reserved. Vastu Compliant Architecture &amp; Engineering.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-block text-[11px] text-[#cf9f8a]">
              Quality · Precision · Integrity
            </span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1f4650] bg-[#0c2a34]/60 text-xs text-[#bfe3e0] hover:text-white hover:bg-[#16414b] hover:border-[#bfe3e0]/50 transition-all cursor-pointer shadow-xs"
              aria-label="Scroll to top"
            >
              <span>Back to top</span>
              <ChevronUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
