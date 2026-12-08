/** @type {import('tailwindcss').Config} */
import tailwindScrollbar from "tailwind-scrollbar";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', "system-ui", "sans-serif"],
        display: ['Geist', "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
      },
      colors: {
        // Neutral greys + one cobalt accent, used sparingly.
        theme: {
          bg: "#fafafa",
          surface: "#ffffff",
          container: "#f1f2f4",
          containerHigh: "#e8e9ec",
          text: "#18191c",
          muted: "#55585f",
          border: "#e3e4e8",
          accent: "#3451d1",
          accentHover: "#2a41a8",
          onAccent: "#ffffff",
          accentSoft: "#e8e9ec",
          onAccentSoft: "#18191c",
        },
        themeDark: {
          bg: "#0e0f11",
          surface: "#16171a",
          container: "#1b1d21",
          containerHigh: "#24262b",
          text: "#ecedef",
          muted: "#a6a9b0",
          border: "#2c2e33",
          accent: "#8ea2ff",
          accentHover: "#b4c1ff",
          onAccent: "#0b1030",
          accentSoft: "#26282e",
          onAccentSoft: "#ecedef",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(24, 25, 28, 0.06), 0 2px 8px -2px rgba(24, 25, 28, 0.08)",
        lift: "0 12px 32px -12px rgba(52, 81, 209, 0.3)",
      },
      transitionTimingFunction: {
        // Material 3 "emphasized" curve: quick start, long gentle settle.
        emphasized: "cubic-bezier(0.2, 0, 0, 1)",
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
