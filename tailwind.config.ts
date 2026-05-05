import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "var(--color-teal)",
          dark: "var(--color-teal-dark)",
          light: "var(--color-teal-light)",
        },
        copper: {
          DEFAULT: "var(--color-copper)",
          dark: "var(--color-copper-dark)",
          light: "var(--color-copper-light)",
        },
        navy: "var(--color-navy)",
        offwhite: "var(--color-offwhite)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        float: "float 8s ease-in-out infinite",
        "float-reverse": "float-reverse 9s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out infinite 2s",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(2deg)" },
        },
        "float-reverse": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(15px) rotate(-2deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
