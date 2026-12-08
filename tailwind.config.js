/** @type {import('tailwindcss').Config} */
import tailwindScrollbar from "tailwind-scrollbar";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        display: ["Geist", "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
      },
      colors: {
        // Cool neutral greys + a single burnt-orange accent.
        theme: {
          bg: "#f6f7f8",
          surface: "#ffffff",
          text: "#16171b",
          muted: "#5a5d66",
          border: "#e3e5e8",
          accent: "#c2410c", // burnt orange (orange-700)
          accentHover: "#9a3412", // orange-800
        },
        themeDark: {
          bg: "#0d0e11",
          surface: "#16171b",
          text: "#f2f3f5",
          muted: "#a3a6ae",
          border: "#272a30",
          accent: "#fb923c", // orange-400
          accentHover: "#fdba74", // orange-300
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22, 23, 27, 0.04), 0 4px 16px -8px rgba(22, 23, 27, 0.12)",
        lift: "0 16px 40px -18px rgba(22, 23, 27, 0.28)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [tailwindScrollbar],
};
