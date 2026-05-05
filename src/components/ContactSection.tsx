"use client";

import { SITE, ADDRESSES } from "@/lib/constants";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, form submission logic goes here
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-offwhite">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="section-label justify-center">Get In Touch</div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.15] mb-4 text-balance">
              Let&apos;s Move <em className="italic text-copper">Your Goods.</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-navy/70 text-lg text-balance">
              Tell us what you need and we&apos;ll get back to you within 24 hours.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <ScrollReveal delay={200}>
              <h3 className="text-[11px] uppercase tracking-[0.15em] text-copper font-semibold mb-3">
                {ADDRESSES.india.label}
              </h3>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-teal mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <p className="text-sm text-navy/70 leading-relaxed">{ADDRESSES.india.full}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <h3 className="text-[11px] uppercase tracking-[0.15em] text-copper font-semibold mb-3">
                {ADDRESSES.china.label}
              </h3>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-teal mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <p className="text-sm text-navy/70 leading-relaxed">{ADDRESSES.china.full}</p>
              </div>
            </ScrollReveal>

            {/* Phone & Email */}
            <ScrollReveal delay={400}>
              <div className="space-y-4 pt-2">
                <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 group">
                  <svg className="w-4 h-4 text-teal shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span className="text-sm text-navy/70 group-hover:text-teal transition-colors">{SITE.phone}</span>
                </a>

                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 group">
                  <svg className="w-4 h-4 text-teal shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 7L2 7" />
                  </svg>
                  <span className="text-sm text-navy/70 group-hover:text-teal transition-colors">{SITE.email}</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Contact Form */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={300} className="h-full">
              {submitted ? (
                <div className="bg-white rounded-lg p-8 lg:p-10 border border-teal/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                  <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center mb-6 animate-[bounce_2s_infinite]">
                    <svg className="w-8 h-8 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-2">Thank you!</h3>
                  <p className="text-navy/60">We&apos;ll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-lg p-8 lg:p-10 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                >
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                        What product do you need?
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                        Approximate quantity
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-navy/40 font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 rounded border border-gray-200 bg-offwhite text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/20 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full rounded bg-navy py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-navy/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center"
                  >
                    Send Enquiry
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
