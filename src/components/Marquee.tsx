"use client";

import { MARQUEE_ITEMS } from "@/lib/constants";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="py-8 border-y border-gray-200/60 bg-white overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center mx-6 lg:mx-8">
            <span className="text-sm lg:text-base font-medium text-navy/40 uppercase tracking-[0.15em]">
              {item}
            </span>
            <span className="ml-6 lg:ml-8 text-copper/40 text-[10px]">◆</span>
          </span>
        ))}
      </div>
    </section>
  );
}
