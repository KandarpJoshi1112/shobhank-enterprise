import { SERVICES } from "@/lib/constants";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

/* ─── Service Icons ─── */
function ServiceIcon({ icon }: { icon: string }) {
  const iconPaths: Record<string, React.ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="16" y1="16" x2="22" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    shield: (
      <path
        d="M12 3L4 7v5c0 5.25 3.4 10.15 8 11.25C16.6 22.15 20 17.25 20 12V7l-8-4z"
        stroke="currentColor" strokeWidth="1.5" fill="none"
      />
    ),
    truck: (
      <>
        <rect x="1" y="6" width="15" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M16 10h4l3 3v3h-7V10z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="19" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </>
    ),
    factory: (
      <>
        <path d="M4 21V10l5 4V10l5 4V6h6v15H4z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="22" y1="2" x2="22" y2="6" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
    chart: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M7 17l4-5 3 3 3-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </>
    ),
    cube: (
      <>
        <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 12l9-5M12 12v10M12 12L3 7" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  };

  return (
    <div className="w-11 h-11 rounded bg-navy flex items-center justify-center mb-5">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-copper">
        {iconPaths[icon] || iconPaths.search}
      </svg>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <ScrollReveal delay={100}>
            <div className="section-label">What We Offer</div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.15] mb-4 text-balance">
              End-to-End Trade <em className="italic text-copper">Services.</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-navy/70 text-lg text-balance">
              Everything you need to import from China — under one roof.
            </p>
          </ScrollReveal>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200/80 mb-12">
          {SERVICES.map((service, idx) => (
            <ScrollReveal 
              key={service.title} 
              delay={200 + (idx % 3) * 100} // Staggered delay based on column
              className="h-full"
            >
              <div className="group h-full border-b border-r border-gray-200/80 p-8 lg:p-10 transition-colors duration-300 hover:bg-offwhite flex flex-col">
                <ServiceIcon icon={service.icon} />
                <h3 className="text-lg font-bold text-navy mb-3 group-hover:text-teal transition-colors duration-300 text-balance">
                  {service.title}
                </h3>
                <p className="text-sm text-navy/70 leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mt-auto">
                  {service.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-copper mt-1 text-[10px]">◆</span>
                      <span className="text-xs text-navy/60">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={400} className="text-center">
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center rounded bg-navy px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-navy/90 hover:shadow-lg active:scale-[0.98]"
          >
            Get a Quote for Your Requirement
            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
