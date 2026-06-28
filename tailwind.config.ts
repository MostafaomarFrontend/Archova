import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          150: "#E9EEF4",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
        teal: {
          DEFAULT: "#0D9488",
          soft: "#CCFBF1",
          600: "#0D9488",
          700: "#0F766E",
        },
        indigo: {
          DEFAULT: "#4F46E5",
          soft: "#E0E7FF",
          600: "#4F46E5",
        },
        emerald: {
          DEFAULT: "#059669",
          soft: "#D1FAE5",
          600: "#059669",
        },
        amber: {
          DEFAULT: "#D97706",
          soft: "#FEF3C7",
          600: "#D97706",
        },
        rose: {
          DEFAULT: "#E11D48",
          soft: "#FFE4E6",
          600: "#E11D48",
        },
        sky: {
          DEFAULT: "#0284C7",
          soft: "#E0F2FE",
          600: "#0284C7",
        },
        violet: {
          DEFAULT: "#7C3AED",
          soft: "#EDE9FE",
          600: "#7C3AED",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        sm: "0 1px 2px rgba(15,23,42,.06), 0 1px 3px rgba(15,23,42,.08)",
        md: "0 4px 12px rgba(15,23,42,.08), 0 2px 4px rgba(15,23,42,.04)",
        lg: "0 12px 32px rgba(15,23,42,.12)",
      },
      borderRadius: {
        DEFAULT: "14px",
        sm: "10px",
      },
      animation: {
        fade: "fade 0.25s ease",
      },
      keyframes: {
        fade: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
