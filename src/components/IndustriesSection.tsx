import { INDUSTRIES } from "@/lib/constants";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

/* ─── Industry Icons ─── */
function IndustryIcon({ icon }: { icon: string }) {
  const iconPaths: Record<string, React.ReactNode> = {
    building: (
      <>
        <rect x="4" y="4" width="16" height="18" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="9" y1="4" x2="9" y2="22" stroke="currentColor" strokeWidth="1.5" />
        <line x1="15" y1="4" x2="15" y2="22" stroke="currentColor" strokeWidth="1.5" />
        <line x1="4" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1.5" />
        <line x1="4" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
    chip: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="9" y1="3" x2="9" y2="6" stroke="currentColor" strokeWidth="1.5" />
        <line x1="15" y1="3" x2="15" y2="6" stroke="currentColor" strokeWidth="1.5" />
        <line x1="9" y1="18" x2="9" y2="21" stroke="currentColor" strokeWidth="1.5" />
        <line x1="15" y1="18" x2="15" y2="21" stroke="currentColor" strokeWidth="1.5" />
        <line x1="3" y1="9" x2="6" y2="9" stroke="currentColor" strokeWidth="1.5" />
        <line x1="3" y1="15" x2="6" y2="15" stroke="currentColor" strokeWidth="1.5" />
        <line x1="18" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" />
        <line x1="18" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
    fabric: (
      <>
        <path d="M3 6c3-3 6 0 9-3s6 0 9-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M3 12c3-3 6 0 9-3s6 0 9-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M3 18c3-3 6 0 9-3s6 0 9-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </>
    ),
    car: (
      <>
        <path d="M5 17h14V12l-2-5H7L5 12v5z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="8" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="16" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
    home: (
      <>
        <path d="M3 10l9-7 9 7v10a1 1 0 01-1 1H4a1 1 0 01-1-1V10z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <rect x="9" y="14" width="6" height="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  };

  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-copper group-hover:scale-110 transition-transform duration-300">
      {iconPaths[icon] || iconPaths.building}
    </svg>
  );
}

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-24 lg:py-32 bg-offwhite">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="section-label justify-center">Who We Work With</div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.15] mb-4 text-balance">
              Industries We <em className="italic text-copper">Serve.</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-navy/70 text-lg text-balance">
              We source and ship across a wide range of product categories between China and India.
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry, idx) => (
            <ScrollReveal key={industry.title} delay={100 + (idx % 3) * 100} className="h-full">
              <div className="group h-full bg-white rounded-lg p-6 lg:p-8 border border-gray-100 hover:border-copper/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-offwhite group-hover:bg-copper-light transition-colors duration-300 mb-6">
                  <IndustryIcon icon={industry.icon} />
                </div>
                <h3 className="text-lg font-bold text-navy group-hover:text-teal transition-colors duration-300 mb-2">
                  {industry.title}
                </h3>
                <p className="text-sm text-navy/60 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </ScrollReveal>
          ))}

          {/* 7th CTA Card */}
          <ScrollReveal delay={400} className="h-full">
            <Link
              href="#contact"
              className="group h-full bg-navy rounded-lg p-6 lg:p-8 border border-navy hover:border-teal hover:shadow-[0_8px_30px_rgba(26,107,107,0.2)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-center relative overflow-hidden"
            >
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal/10 rounded-full blur-2xl group-hover:bg-teal/20 transition-colors duration-300" />
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-3">
                  <em className="font-serif italic text-copper">&amp;</em> More
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                  Tell us your product — we&apos;ll find the right supplier for you.
                </p>
                <span className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.15em] text-teal group-hover:text-white transition-colors duration-200">
                  Contact Us <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
