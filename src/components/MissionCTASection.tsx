"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Rocket, Send, Sparkles, Phone, Mail, CheckCircle2 } from "lucide-react";
import CyberButton from "@/components/CyberButton";
import { getContactInfo, DEFAULT_CONTACT_INFO } from "@/lib/getContactInfo";
import { SectionHeading } from "@/lib/getSectionHeading";

export interface MissionCTASectionProps {
  initialHeading?: SectionHeading | null;
}

export default function MissionCTASection({ initialHeading }: MissionCTASectionProps = {}) {
  const activeBadge = initialHeading?.badge || "LET'S CONNECT | START A CONVERSATION";
  const activeTitle = initialHeading?.title;
  const activeSubtitle =
    initialHeading?.subtitle ||
    "Whether you're looking to build smarter technology, accelerate digital growth, create a distinctive brand or produce compelling visual content, RND Technosoft is ready to bring your next big idea to life.";
  const activeTagline =
    initialHeading?.tagline ||
    "Tell us what you're envisioning. Let's explore the possibilities and build something that moves your business forward.";
  const router = useRouter();
  const [contactInfo, setContactInfo] = useState(DEFAULT_CONTACT_INFO);

  useEffect(() => {
    getContactInfo().then(setContactInfo);
  }, []);

  const primaryEmail =
    contactInfo.email || contactInfo.emails?.[0] || "bdm@rndtechnosoft.com";
  const primaryPhone =
    contactInfo.phone || contactInfo.phones?.[0] || "+91-730 494 5823";
  const headingLines = (
    contactInfo.home_heading || "HAVE A VISION?\nLET'S MAKE IT\nHAPPEN."
  ).split("\n");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "Websites & Web Apps",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          source: "Homepage Mission CTA",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      if (typeof window !== "undefined" && typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === "function") {
        (window as unknown as { gtag: (...args: unknown[]) => void }).gtag("event", "generate_lead", {
          event_category: "contact",
          event_label: formData.service,
        });
      }

      setSubmitted(true);
      router.push("/thank-you?type=inquiry");
      setFormData({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: "Websites & Web Apps",
        message: "",
      });
      setTimeout(() => setSubmitted(false), 8000);
    } catch (err: any) {
      console.error("Mission CTA submit error:", err);
      setErrorMessage(err.message || "Failed to send message.");
      setTimeout(() => setErrorMessage(null), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28 bg-transparent text-white overflow-hidden border-t border-white/5 px-4 sm:px-8 lg:px-12 scroll-mt-20">
      {/* Warp Portal Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#FFD400]/8 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.015] border border-white/15 p-8 sm:p-14 lg:p-16 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
          {/* Top Amber Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FFD400] to-transparent shadow-[0_0_20px_#FFD400]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading & Value Prop */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD400]/10 border border-[#FFD400]/30 text-[#FFD400] text-xs font-mono font-medium tracking-[0.25em] uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeBadge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-syne)] font-bold tracking-tight leading-[1.1] uppercase text-white mb-8">
                {activeTitle ? (
                  activeTitle
                ) : (
                  <>
                    HAVE A VISION?
                    <br />
                    LET&apos;S MAKE IT
                    <br />
                    HAPPEN.
                  </>
                )}
              </h2>

              <div className="space-y-5 mb-8">
                <p className="text-sm sm:text-base text-white/70 leading-relaxed font-light">
                  {activeSubtitle}
                </p>

                <p className="text-sm sm:text-base text-white/70 leading-relaxed font-light">
                  {activeTagline}
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/10">
                <a
                  href={`mailto:${primaryEmail}`}
                  className="flex items-start gap-3 text-sm hover:text-[#FFD400] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#FFD400] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-white/50 text-xs font-mono uppercase tracking-wider mb-0.5">
                      {(contactInfo.email_card_title || "WRITE US").toUpperCase()}:
                    </span>
                    <span className="text-white group-hover:text-[#FFD400]">
                      {primaryEmail}
                    </span>
                  </div>
                </a>
                <a
                  href={`tel:${primaryPhone.replace(/[^\d+]/g, "")}`}
                  className="flex items-start gap-3 text-sm hover:text-[#FFD400] transition-colors group"
                >
                  <Phone className="w-4 h-4 text-[#FFD400] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-white/50 text-xs font-mono uppercase tracking-wider mb-0.5">
                      PHONE:
                    </span>
                    <span className="text-white group-hover:text-[#FFD400]">
                      {primaryPhone}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form */}
            <div className="lg:col-span-6">
              <div className="p-7 sm:p-9 rounded-2xl bg-[#050608]/90 backdrop-blur-xl border border-white/10 shadow-2xl">
                <h3 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-syne)] text-white mb-3">
                  {contactInfo.home_right_title}
                </h3>
                <p className="text-sm sm:text-base font-[family-name:var(--font-syne)] font-light text-white/60 leading-relaxed mb-8">
                  {contactInfo.home_right_desc}
                </p>

                {submitted ? (
                  <div className="p-8 rounded-xl bg-[#FFD400]/10 border border-[#FFD400]/40 text-center animate-in fade-in">
                    <CheckCircle2 className="w-12 h-12 text-[#FFD400] mx-auto mb-3" />
                    <h4 className="text-xl font-bold font-[family-name:var(--font-syne)] text-white mb-2">
                      Message Received!
                    </h4>
                    <p className="text-sm text-white/70">
                      Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="mission-name" className="block text-sm text-white/70 mb-2">
                          Your Name
                        </label>
                        <input
                          id="mission-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Enter your name"
                          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#FFD400]/50 transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="mission-company" className="block text-sm text-white/70 mb-2">
                          Company Name <span className="text-white/40">(Optional)</span>
                        </label>
                        <input
                          id="mission-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          placeholder="Your company"
                          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#FFD400]/50 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="mission-email" className="block text-sm text-white/70 mb-2">
                          Business Email Address
                        </label>
                        <input
                          id="mission-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#FFD400]/50 transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="mission-phone" className="block text-sm text-white/70 mb-2">
                          Phone Number <span className="text-white/40">(Optional)</span>
                        </label>
                        <input
                          id="mission-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#FFD400]/50 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-white/70 mb-2">
                        What Can We Help You With?
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-[#FFD400]/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="Technology Solutions">Technology Solutions</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Branding & Design">Branding & Design</option>
                        <option value="Media Production">Media Production</option>
                        <option value="Multiple Services/Complete Digital Solutions">Multiple Services/Complete Digital Solutions</option>
                        <option value="Not sure yet - Let's Discuss">Not sure yet - Let&apos;s Discuss</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-white/70 mb-2">
                        Tell Us About Your Project
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share your goals, requirements, expectations or ideas..."
                        className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#FFD400]/50 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-lg bg-[#FFD400] hover:bg-[#ffe033] disabled:opacity-50 text-black font-bold text-sm transition-all shadow-[0_0_20px_rgba(255,212,0,0.3)] hover:shadow-[0_0_30px_rgba(255,212,0,0.5)] flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <span>SEND MESSAGE</span>
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                    {errorMessage && (
                      <p className="text-xs text-red-400 font-mono mt-2 text-center">{errorMessage}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
