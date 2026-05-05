import ScrollReveal from "./ScrollReveal";
import dynamic from "next/dynamic";

const Hero3DScene = dynamic(() => import("./Hero3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-2 border-teal border-t-copper animate-spin opacity-50" />
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative bg-navy min-h-screen flex items-center overflow-x-hidden"
    >
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl w-full px-5 lg:px-8 pt-28 pb-16 lg:py-0 z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — Text */}
          <div className="z-10 pointer-events-auto">
            <ScrollReveal delay={100}>
              <div className="section-label !text-copper/80 !mb-8">
                China · India · Global Trade
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 text-balance">
                Sourcing from{" "}
                <em className="italic text-copper pr-1">China.</em>
                <br />
                <span className="text-white/90">Delivered to India.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-lg mb-10 text-balance">
                End-to-end trade solutions — from factory floor in China to
                your warehouse in India. We handle sourcing, freight, customs,
                and last-mile delivery so you don&apos;t have to.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-navy transition-all duration-200 hover:bg-offwhite hover:shadow-lg active:scale-[0.97]"
                >
                  Get a Quote
                </a>
                <a
                  href="#services"
                  className="group inline-flex items-center justify-center rounded border border-white/20 px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:border-copper hover:text-copper"
                >
                  See Our Services
                  <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Trade Route Animation */}
          <div className="flex items-center justify-center w-full h-[300px] sm:h-[380px] lg:h-[560px] xl:h-[640px]">
            <ScrollReveal
              animation="fade-in"
              duration="duration-1000"
              delay={300}
              className="w-full h-full relative pointer-events-auto"
            >
              <Hero3DScene />
            </ScrollReveal>
          </div>

        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent z-10 pointer-events-none" />
    </section>
  );
}
