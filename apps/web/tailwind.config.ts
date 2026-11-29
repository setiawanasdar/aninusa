import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "../../packages/player/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070709",
          900: "#0c0c10",
          850: "#111116",
          800: "#16161e",
          750: "#1c1c26",
          700: "#242430",
          600: "#2f2f3e",
        },
        accent: {
          DEFAULT: "#ff3b5c",
          hover: "#e63350",
          soft: "rgba(255, 59, 92, 0.14)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "Plus Jakarta Sans",
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 8px 24px -12px rgba(0,0,0,0.8), 0 2px 6px -1px rgba(0,0,0,0.6)",
        "card-hover": "0 16px 36px -16px rgba(0,0,0,0.9), 0 4px 12px -2px rgba(0,0,0,0.7)",
        glow: "0 0 24px -6px rgba(255, 59, 92, 0.45)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 320ms ease-out both",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
