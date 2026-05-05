"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

/* ─── Interlocked-Circles Logo Icon ─── */
function LogoIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="16" r="9" stroke="#1A6B6B" strokeWidth="2.5" fill="none" />
      <circle cx="20" cy="16" r="9" stroke="#C07A50" strokeWidth="2.5" fill="none" />
      <path d="M16 9.5a9 9 0 0 1 0 13" stroke="#1A6B6B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M16 9.5a9 9 0 0 0 0 13" stroke="#C07A50" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

/* ─── Hamburger / X Icon ─── */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-navy">
      {open ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ) : (
        <>
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </>
      )}
    </svg>
  );
}

/* ─── Main Navbar ─── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(`#${id}`);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 67;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setActiveSection(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md shadow-black/[0.06]" : ""
      }`}
    >
      {/* Main bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link href="#hero" onClick={(e) => handleNavClick(e, "#hero")} className="flex items-center gap-2.5 shrink-0">
          <LogoIcon />
          <span className="text-[15px] font-bold tracking-[0.15em] uppercase">
            <span className="text-teal">Shobhank</span>
            <span className="text-copper ml-1">Enterprise</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 hover:text-copper ${
                activeSection === link.href ? "text-copper" : "text-navy/70"
              }`}
            >
              {link.label}
              <span
                className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-copper transition-transform duration-300 origin-left ${
                  activeSection === link.href ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="ml-5 rounded bg-copper px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:bg-copper-dark active:scale-[0.97]"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((p) => !p)}
          className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {/* Bottom accent bar */}
      <div className="flex h-[3px]">
        <div className="w-1/2 bg-teal" />
        <div className="w-1/2 bg-copper" />
      </div>

      {/* Mobile dropdown */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100 ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative px-3 py-2.5 rounded text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
                activeSection === link.href
                  ? "text-copper bg-copper-light"
                  : "text-navy/70 hover:bg-gray-50 hover:text-copper"
              }`}
            >
              {link.label}
              {activeSection === link.href && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-copper" />
              )}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="mt-3 rounded bg-copper px-5 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:bg-copper-dark active:scale-[0.97]"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
