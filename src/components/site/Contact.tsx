import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { contact } from "./data";
import { trackEvent } from "@/lib/analytics";

export function Contact({ isDedicatedPage = false }: { isDedicatedPage?: boolean }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    trackEvent("contact_form_submit", { page: window.location.pathname });
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="bg-[#faf8f5] py-3 sm:py-4 scroll-mt-20 text-[#effaf8]">
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Contact Container Matching Reference (.ct) */}
        <div className="rounded-[28px] sm:rounded-[32px] p-5 sm:p-7 lg:p-8 shadow-[0_24px_54px_rgba(0,0,0,0.35)] bg-[#09222c]/90 border border-[#1f4650]">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 items-start">
            {/* Left Column: Information */}
            <div>
              <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3 mb-1">
                {isDedicatedPage ? (
                  <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                    Contact Us
                  </h1>
                ) : (
                  <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                    Contact Us
                  </h2>
                )}
                <span className="text-[#cf9f8a] text-base sm:text-lg font-light">·</span>
                <span className="font-display text-base sm:text-lg lg:text-xl text-[#cfe8e5] font-medium tracking-tight">
                  Let’s plan your space
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#cfe8e5]/90 leading-relaxed">
                Tell us about your project and our expert engineering team will get back to you.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#16414b] text-[#ecd0c3]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ecd0c3]">
                      Phone
                    </span>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      onClick={() => trackEvent("phone_click", { location: "contact_section" })}
                      className="block text-sm sm:text-base font-semibold text-[#effaf8] hover:text-[#ecd0c3] transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#16414b] text-[#ecd0c3]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ecd0c3]">
                      Email
                    </span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block text-sm sm:text-base font-semibold text-[#effaf8] hover:text-[#ecd0c3] transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#16414b] text-[#ecd0c3]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ecd0c3]">
                      Office Address
                    </span>
                    <p className="text-xs sm:text-sm text-[#effaf8] font-medium leading-relaxed max-w-md">
                      {contact.address}
                    </p>
                    <p className="mt-0.5 text-xs text-[#cfe8e5]/85 leading-relaxed max-w-md">
                      <span className="font-semibold text-[#ecd0c3]">Landmark:</span> {contact.landmark}
                    </p>
                    <a
                      href={contact.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#bfe3e0] hover:text-[#ecd0c3] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#16414b] text-[#ecd0c3]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ecd0c3]">
                      Timings
                    </span>
                    <p className="text-xs sm:text-sm text-[#cfe8e5] leading-relaxed font-medium">
                      {contact.timings}
                    </p>
                  </div>
                </div>

                {/* Social Media Handles */}
                <div className="pt-2">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#ecd0c3] mb-2.5">
                    Follow Us
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(225,48,108,0.35)] transition-all duration-300 hover:brightness-110"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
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
                      <span>Instagram</span>
                    </a>
                    <a
                      href={contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1877F2] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(24,119,242,0.35)] transition-all duration-300 hover:brightness-110"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#ecd0c3] mb-1.5">
                  Your Name
                </label>
                <input
                  required
                  placeholder="Your full name"
                  className="w-full rounded-[14px] border-[1.5px] border-[#bfe3e0]/45 hover:border-[#bfe3e0]/75 bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/45 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/25"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#ecd0c3] mb-1.5">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+91 94401 33003"
                  className="w-full rounded-[14px] border-[1.5px] border-[#bfe3e0]/45 hover:border-[#bfe3e0]/75 bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/45 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/25"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#ecd0c3] mb-1.5">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-[14px] border-[1.5px] border-[#bfe3e0]/45 hover:border-[#bfe3e0]/75 bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/45 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/25"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#ecd0c3] mb-1.5">
                  Project Description
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your project requirements..."
                  className="w-full rounded-[14px] border-[1.5px] border-[#bfe3e0]/45 hover:border-[#bfe3e0]/75 bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/45 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/25 resize-none"
                />
              </div>

              {sent ? (
                <div className="flex items-center gap-2 rounded-[14px] bg-[#16414b] border border-[#cf9f8a]/50 p-3 text-xs font-semibold text-[#ecd0c3]">
                  <CheckCircle2 size={16} className="text-[#ecd0c3]" />
                  <span>Thank you! Your message has been sent. Our team will contact you shortly.</span>
                </div>
              ) : (
                <button type="submit" className="btn-petrol w-full mt-2 cursor-pointer">
                  <Send size={15} />
                  Send Message
                </button>
              )}
            </form>
          </div>

          {/* Office Location Map */}
          <div className="mt-7 pt-6 border-t border-[#1f4650]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#ecd0c3]" />
                <h3 className="font-display text-sm sm:text-base font-semibold text-[#effaf8]">
                  Office Location — Bhagathnagar, Karimnagar
                </h3>
              </div>
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#bfe3e0]/30 bg-[#16414b]/80 px-3.5 py-1.5 text-xs font-semibold text-[#bfe3e0] hover:bg-[#166079] hover:text-white transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#1f4650] bg-[#0c3f50]/60 shadow-lg">
              <iframe
                title="Devi Consultancy Office Location Map"
                src={contact.mapEmbedUrl}
                className="h-60 sm:h-72 lg:h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
