import { ADDRESSES } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";

// ─── Static Trade Info Cards ─────────────────────────────────────────────────

const CARDS = [
  {
    icon: "🏭",
    title: "Factory-Direct Sourcing",
    desc: "We identify verified manufacturers in China, cut out middlemen and negotiate factory-floor prices on your behalf.",
    accent: "#C07A50",
  },
  {
    icon: "🚢",
    title: "End-to-End Logistics",
    desc: "From the factory gate to your warehouse — sea freight, customs clearance, documentation and last-mile delivery handled entirely by us.",
    accent: "#1A6B6B",
  },
  {
    icon: "🔍",
    title: "Quality Inspection",
    desc: "On-site quality audits at the source before a single unit ships. Your order meets spec or it doesn't leave China.",
    accent: "#C07A50",
  },
  {
    icon: "📋",
    title: "Customs & Compliance",
    desc: "Full handling of import/export documentation, duties, HS codes and regulatory compliance on both ends.",
    accent: "#1A6B6B",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-offwhite overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── Left — Text ── */}
          <div className="z-10">
            <ScrollReveal delay={100}>
              <div className="section-label">Who We Are</div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.15] mb-6 text-balance">
                Your Trade Partner Between{" "}
                <em className="italic text-copper">China</em> and India
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="text-navy/70 text-base leading-relaxed mb-6">
                Shobhank Enterprise is a Rajkot-based global trade company built
                for businesses that want to source products from China without
                the complexity.
              </p>

              <p className="text-navy/70 text-base leading-relaxed mb-8">
                We act as your complete trade partner — finding the right
                manufacturer, negotiating the best price, inspecting quality at
                the factory, handling all customs on both ends, and delivering
                your container straight to your door in India.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p className="font-serif text-xl font-bold text-navy mb-8 text-balance">
                No middlemen. No guesswork. Just goods, moving.
              </p>
            </ScrollReveal>

            {/* Value Pills */}
            <ScrollReveal delay={500}>
              <div className="flex flex-wrap gap-3 mb-12">
                {["Factory-Direct Sourcing", "Transparent Pricing", "End-to-End Handling"].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-teal border border-teal/10 shadow-sm transition-transform hover:-translate-y-0.5 duration-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            {/* Offices */}
            <ScrollReveal delay={600}>
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                <div>
                  <div className="font-serif text-xl font-bold text-teal mb-1">
                    {ADDRESSES.india.label}
                  </div>
                  <div className="text-sm text-navy/60 max-w-[200px] leading-relaxed">
                    {ADDRESSES.india.full}
                  </div>
                </div>
                <div className="hidden sm:block w-px bg-gray-200 self-stretch" />
                <div>
                  <div className="font-serif text-xl font-bold text-copper mb-1">
                    {ADDRESSES.china.label}
                  </div>
                  <div className="text-sm text-navy/60 max-w-[200px] leading-relaxed">
                    {ADDRESSES.china.full}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* ── Right — Static Trade Cards ── */}
          <div className="w-full mt-4 lg:mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CARDS.map((card, i) => (
                <ScrollReveal key={card.title} delay={200 + i * 100}>
                  <div
                    className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
                  >
                    {/* Accent top-border */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
                      style={{ background: card.accent }}
                    />

                    {/* Icon */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                      style={{ background: card.accent + "18" }}
                    >
                      {card.icon}
                    </div>

                    {/* Text */}
                    <h3
                      className="font-serif text-[15px] font-bold mb-2 leading-snug"
                      style={{ color: card.accent }}
                    >
                      {card.title}
                    </h3>
                    <p className="text-navy/60 text-[13px] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Bottom stat strip */}
            <ScrollReveal delay={650}>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { value: "500+", label: "Containers Shipped" },
                  { value: "12+", label: "Years Experience" },
                  { value: "98%", label: "On-Time Delivery" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-navy rounded-xl py-4 px-3 text-center"
                  >
                    <div className="font-serif text-xl font-bold text-copper">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-white/50 mt-0.5 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
