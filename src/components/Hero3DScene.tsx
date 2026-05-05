"use client";

import { useEffect, useRef, useState } from "react";

// SVG path for the curved arc from China (right) to India (left)
// Coordinates are within a 600×400 viewBox
const CHINA = { x: 470, y: 100 };
const INDIA = { x: 130, y: 300 };
// Control point for the bezier curve — arcs upward
const CTRL = { x: 300, y: -40 };

const PATH_D = `M ${CHINA.x} ${CHINA.y} Q ${CTRL.x} ${CTRL.y} ${INDIA.x} ${INDIA.y}`;

// Compute point on quadratic bezier at t ∈ [0, 1]
function bezierPoint(t: number) {
  const mt = 1 - t;
  const x = mt * mt * CHINA.x + 2 * mt * t * CTRL.x + t * t * INDIA.x;
  const y = mt * mt * CHINA.y + 2 * mt * t * CTRL.y + t * t * INDIA.y;
  return { x, y };
}

export default function Hero3DScene() {
  const [t, setT] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const DURATION = 3200; // ms per full traversal

  useEffect(() => {
    const animate = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;
      const progress = (elapsed % DURATION) / DURATION;
      setT(progress);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const dot = bezierPoint(t);

  // Fade in/out near endpoints for polish
  const dotOpacity =
    t < 0.06
      ? t / 0.06
      : t > 0.94
      ? (1 - t) / 0.06
      : 1;

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 600 400"
        className="w-full h-full"
        style={{ maxHeight: "100%", overflow: "visible" }}
        aria-label="Trade route from China to India"
      >
        <defs>
          {/* Glow filter for the dot */}
          <filter id="dot-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle glow on the path */}
          <filter id="line-glow" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradient along the arc */}
          <linearGradient id="arc-grad" x1="1" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C07A50" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#d4a373" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1A6B6B" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* ── Arc glow (blurred copy behind) ── */}
        <path
          d={PATH_D}
          fill="none"
          stroke="url(#arc-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#line-glow)"
          opacity="0.4"
        />

        {/* ── Main arc line ── */}
        <path
          d={PATH_D}
          fill="none"
          stroke="url(#arc-grad)"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* ── China node ── */}
        <circle cx={CHINA.x} cy={CHINA.y} r="5" fill="#C07A50" opacity="0.9" />
        <circle cx={CHINA.x} cy={CHINA.y} r="9" fill="none" stroke="#C07A50" strokeWidth="1" opacity="0.35" />

        {/* ── India node ── */}
        <circle cx={INDIA.x} cy={INDIA.y} r="5" fill="#1A6B6B" opacity="0.9" />
        <circle cx={INDIA.x} cy={INDIA.y} r="9" fill="none" stroke="#1A6B6B" strokeWidth="1" opacity="0.35" />

        {/* ── CHINA label ── */}
        <g transform={`translate(${CHINA.x}, ${CHINA.y})`}>
          {/* Badge */}
          <rect x="10" y="-22" width="72" height="24" rx="4" fill="#C07A50" fillOpacity="0.12" stroke="#C07A50" strokeWidth="0.8" strokeOpacity="0.5" />
          <text
            x="46"
            y="-5"
            textAnchor="middle"
            fill="#C07A50"
            fontSize="11"
            fontFamily="'Inter', sans-serif"
            fontWeight="600"
            letterSpacing="2"
          >
            CHINA
          </text>
          {/* Small flag accent line */}
          <line x1="10" y1="-10" x2="10" y2="-10" stroke="#C07A50" strokeWidth="1" />
        </g>

        {/* ── INDIA label ── */}
        <g transform={`translate(${INDIA.x}, ${INDIA.y})`}>
          <rect x="-82" y="-22" width="72" height="24" rx="4" fill="#1A6B6B" fillOpacity="0.12" stroke="#1A6B6B" strokeWidth="0.8" strokeOpacity="0.5" />
          <text
            x="-46"
            y="-5"
            textAnchor="middle"
            fill="#4db6b6"
            fontSize="11"
            fontFamily="'Inter', sans-serif"
            fontWeight="600"
            letterSpacing="2"
          >
            INDIA
          </text>
        </g>

        {/* ── Moving dot with trail glow ── */}
        <g opacity={dotOpacity}>
          {/* Outer glow halo */}
          <circle
            cx={dot.x}
            cy={dot.y}
            r="10"
            fill="white"
            fillOpacity="0.06"
            filter="url(#dot-glow)"
          />
          {/* Mid ring */}
          <circle
            cx={dot.x}
            cy={dot.y}
            r="5"
            fill="white"
            fillOpacity="0.15"
          />
          {/* Core dot */}
          <circle
            cx={dot.x}
            cy={dot.y}
            r="3"
            fill="white"
            filter="url(#dot-glow)"
          />
        </g>

        {/* ── Direction arrow near midpoint ── */}
        {/* Subtle label between the two nodes */}
       
      </svg>
    </div>
  );
}