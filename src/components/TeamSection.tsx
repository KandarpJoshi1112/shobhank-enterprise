import { TEAM_MEMBERS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";

export default function TeamSection() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="section-label justify-center">Our People</div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.15] mb-4 text-balance">
              The Team Behind <em className="italic text-copper">Shobhank.</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-navy/70 text-lg text-balance">
              Experienced professionals with deep roots in China–India trade.
            </p>
          </ScrollReveal>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <ScrollReveal key={idx} delay={200 + (idx % 3) * 150} className="h-full relative group">
              <div className="bg-offwhite rounded-lg p-8 text-center border border-gray-100 hover:border-copper/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full bg-navy mx-auto mb-6 flex items-center justify-center group-hover:bg-teal group-hover:shadow-lg group-hover:shadow-teal/20 transition-all duration-300">
                  <span className="font-serif text-xl font-bold text-copper group-hover:text-white transition-colors duration-300">
                    {member.initials}
                  </span>
                </div>
                
                {/* Info */}
                <h3 className="text-lg font-bold text-navy mb-1">{member.name}</h3>
                <p className="text-[10px] uppercase tracking-[0.15em] text-copper font-semibold mb-4">
                  {member.role}
                </p>
                <div className="w-8 h-[2px] bg-gray-200 mx-auto mb-4 group-hover:bg-copper group-hover:w-12 transition-all duration-300" />
                <p className="text-sm text-navy/70 leading-relaxed flex-grow">
                  {member.bio}
                </p>
              </div>

              {/* Decorative corner - only for first item to match previous style slightly */}
              {idx === 0 && (
                <>
                  <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-copper/20 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-teal/20 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </>
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
