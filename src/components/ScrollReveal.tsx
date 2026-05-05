"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Delay in milliseconds
  duration?: string; // Tailwind duration class, e.g., 'duration-700'
  animation?: "fade-up" | "fade-in";
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = "duration-1000",
  animation = "fade-up",
}: Props) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before it comes into view
      }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  // Determine starting classes based on animation type
  const baseClasses = `transition-all ease-out ${duration} ${className}`;
  const hiddenClasses = animation === "fade-up" ? "opacity-0 translate-y-8" : "opacity-0";
  const visibleClasses = animation === "fade-up" ? "opacity-100 translate-y-0" : "opacity-100";

  return (
    <div
      ref={ref}
      className={`${baseClasses} ${isVisible ? visibleClasses : hiddenClasses}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
