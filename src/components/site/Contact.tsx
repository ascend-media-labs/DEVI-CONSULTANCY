import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, Clock } from "lucide-react";
import { contact } from "./data";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="bg-[#0c3f50] py-3 sm:py-4 lg:py-5 section-glow-ambient scroll-mt-20 text-[#effaf8]">
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Contact Container Matching Reference (.ct) */}
        <div className="rounded-[28px] sm:rounded-[32px] p-5 sm:p-7 lg:p-8 shadow-[0_24px_54px_rgba(0,0,0,0.35)] bg-[#09222c]/90 border border-[#1f4650]">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 items-start">
            {/* Left Column: Information */}
            <div>
              <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3 mb-1">
                <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#effaf8] to-[#ecd0c3] bg-clip-text text-transparent">
                  Contact Us
                </h2>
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
                    <p className="text-xs sm:text-sm text-[#cfe8e5] leading-relaxed max-w-md">
                      {contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#16414b] text-[#ecd0c3]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ecd0c3]">
                      Working Hours
                    </span>
                    <p className="text-xs sm:text-sm text-[#cfe8e5] leading-relaxed">
                      Mon–Sat 9:00 AM – 7:00 PM · Sunday by appointment
                    </p>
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
                  className="w-full rounded-[14px] border border-[#1f4650] bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/40 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/20"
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
                  className="w-full rounded-[14px] border border-[#1f4650] bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/40 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/20"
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
                  className="w-full rounded-[14px] border border-[#1f4650] bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/40 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/20"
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
                  className="w-full rounded-[14px] border border-[#1f4650] bg-[#0c3f50] px-4 py-3 text-sm text-white placeholder:text-[#cfe8e5]/40 outline-none transition focus:border-[#ecd0c3] focus:ring-2 focus:ring-[#ecd0c3]/20 resize-none"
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
        </div>
      </div>
    </section>
  );
}
