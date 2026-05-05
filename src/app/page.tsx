import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="pt-[67px]">
      <HeroSection />
      <Marquee />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      <HowWeWorkSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
