import Link from "next/link";
import { SITE, ADDRESSES, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative">
        {/* Main footer content */}
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="16" r="9" stroke="#1A6B6B" strokeWidth="2" fill="none" opacity="0.7" />
                  <circle cx="20" cy="16" r="9" stroke="#C07A50" strokeWidth="2" fill="none" opacity="0.7" />
                </svg>
                <span className="text-sm font-bold tracking-[0.15em] uppercase">
                  <span className="text-teal">Shobhank</span>{" "}
                  <span className="text-copper">Enterprise</span>
                </span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Your end-to-end trade partner between China and India.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.15em] text-copper font-semibold mb-5">
                Company
              </h4>
              <nav className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-white/40 hover:text-copper transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Get In Touch */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.15em] text-copper font-semibold mb-5">
                  Get In Touch
                </h4>
                <div className="space-y-3">
                  <a href={`tel:${SITE.phone}`} className="block text-sm text-white/40 hover:text-copper transition-colors">
                    {SITE.phone}
                  </a>
                  <a href={`mailto:${SITE.email}`} className="block text-sm text-white/40 hover:text-copper transition-colors">
                    {SITE.email}
                  </a>
                  <a 
                    href={`https://wa.me/${SITE.whatsapp}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-sm text-teal hover:text-teal-light transition-colors mt-2"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Office Addr */}
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.15em] text-copper font-semibold mb-5 opacity-0 hidden sm:block">
                  Offices
                </h4>
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">{ADDRESSES.india.label}</p>
                    <p className="text-sm text-white/40 leading-relaxed">{ADDRESSES.india.full}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">{ADDRESSES.china.label}</p>
                    <p className="text-sm text-white/40 leading-relaxed">{ADDRESSES.china.full}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-white/30 tracking-wider">
              © 2025 {SITE.companyName}. All rights reserved. · Rajkot, Gujarat, India
            </p>
          </div>
        </div>

        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 flex h-[2px]">
          <div className="w-1/2 bg-teal/40" />
          <div className="w-1/2 bg-copper/40" />
        </div>
      </div>
    </footer>
  );
}
