import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: "#793DCE",
        surface: {
          main: "#ffffff",
          inverse: "#000000",
          cards: "#f5f5f5",
        },
      },
      fontFamily: {
        sans: ["'Inter'", "sans-serif"],
        heading: ["'Inter'", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.02em",
      },
      lineHeight: {
        hero: "1.0",
      },
      animation: {
        shine: "shine var(--duration) infinite linear",
      },
      keyframes: {
        shine: {
          "0%": { backgroundPosition: "0% 0%" },
          "50%": { backgroundPosition: "100% 100%" },
          "100%": { backgroundPosition: "0% 0%" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
