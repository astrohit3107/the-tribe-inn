import type { Config } from "tailwindcss";

/**
 * The Tribe Inn — design tokens
 * Forest-green-led palette with the logo's petrol-teal as a secondary accent,
 * grounded by wood brown, stone grey and a warm cream paper.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — forest green
        forest: {
          DEFAULT: "#2E4A3A",
          deep: "#22382C",
          soft: "#3C5C49",
          muted: "#4E6B58",
        },
        // Secondary — petrol teal (from the logo)
        teal: {
          DEFAULT: "#0E4C5E",
          deep: "#0A3A47",
          soft: "#2C6B7C",
        },
        // Warm wood brown
        bark: {
          DEFAULT: "#6B4A2F",
          soft: "#8A6A47",
          deep: "#4E3520",
        },
        // Stone grey
        stone: {
          DEFAULT: "#6E7375",
          soft: "#9AA0A0",
        },
        // Warm white / cream paper
        cream: {
          DEFAULT: "#F6F1E7",
          light: "#FBF8F1",
          deep: "#EFE7D6",
        },
        // Sky / mountain mist
        mist: {
          DEFAULT: "#C6D6DC",
          soft: "#E1EAED",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "hero": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        micro: "0.28em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        soft: "0 12px 40px -12px rgba(34, 56, 44, 0.18)",
        lift: "0 24px 70px -24px rgba(34, 56, 44, 0.35)",
        glass: "0 8px 32px rgba(17, 40, 30, 0.18)",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scroll-hint": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "scroll-hint": "scroll-hint 1.8s ease-in-out infinite",
        "ken-burns": "ken-burns 18s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
