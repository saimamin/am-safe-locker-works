import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f2f5fb",
          100: "#e2e9f5",
          200: "#c6d3e9",
          300: "#9bb1d4",
          400: "#6887b9",
          500: "#45699e",
          600: "#335281",
          700: "#294168",
          800: "#243756",
          900: "#101f3d",
          950: "#08132a",
        },
        ember: {
          400: "#ff7a3d",
          500: "#ff5b1f",
          600: "#e8460b",
          700: "#b83809",
        },
        gold: {
          300: "#f6cd5f",
          400: "#eeb93e",
          500: "#e09f1d",
          600: "#b87c12",
          700: "#8f5f0d",
        },
        paper: "#f6f5f2",
        background: "rgb(var(--bg) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        muted: "rgb(var(--muted-color) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-text": "rgb(var(--accent-text) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 24px 60px -24px rgba(8, 19, 42, 0.35)",
        glow: "0 0 0 1px rgba(224,159,29,0.4), 0 18px 50px -20px rgba(224,159,29,0.5)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "30%": { opacity: "0.6" },
          "100%": { transform: "translateY(400%)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        scan: "scan 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
