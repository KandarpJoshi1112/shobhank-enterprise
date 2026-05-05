import { PROCESS_STEPS } from "@/lib/constants";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="py-24 lg:py-32 bg-navy relative overflow-hidden">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24 max-w-2xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="section-label justify-center !text-copper/70">
              Our Process
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15] mb-4 text-balance">
              From Enquiry to <em className="italic text-copper">Your Door.</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-white/70 text-lg text-balance">
              A simple, transparent process — you tell us what you need, we handle the rest.
            </p>
          </ScrollReveal>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 mb-16">
          {PROCESS_STEPS.map((step, index) => (
            <ScrollReveal key={step.step} delay={200 + index * 100} className="relative text-center lg:text-left group">
              {/* Connecting line (desktop only) */}
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[90%] h-px bg-white/10 overflow-hidden">
                  <div className="w-full h-full bg-copper/40 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out" />
                </div>
              )}

              {/* Step number */}
              <div className="font-serif text-5xl lg:text-6xl font-bold text-copper/20 mb-4 group-hover:text-copper/40 transition-colors duration-300">
                {step.step}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-3 pr-4 group-hover:text-teal transition-colors duration-300">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-white/50 leading-relaxed mx-auto lg:mx-0 pr-4">
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={600} className="text-center">
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center rounded border border-white/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:border-copper hover:text-copper active:scale-[0.98]"
          >
            Start Your Shipment
            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
