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
        // Core 4-color palette: Deep Navy Blue, Metallic Steel Grey, Brass Gold & Pitch Black
        navy: {
          50: "#f3f5f8",
          100: "#e3e8f0",
          200: "#c8d2e2",
          300: "#8d9bb0",
          400: "#5a6b86",
          500: "#374e74",
          600: "#27406b",
          700: "#1e355c",
          800: "#172b4d",
          900: "#0f2347",
          950: "#071124",
        },
        steel: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
          950: "#090d14",
        },
        gold: {
          200: "#fde8a6",
          300: "#f6cd5f",
          400: "#eeb93e",
          500: "#e09f1d",
          600: "#c89422",
          700: "#8f5f0d",
        },
        brass: {
          200: "#fde8a6",
          300: "#f6cd5f",
          400: "#eeb93e",
          500: "#e09f1d",
          600: "#c89422",
          700: "#8f5f0d",
        },
        obsidian: {
          950: "#000000",
          900: "#0a0a0b",
          850: "#0e0e10",
          800: "#141416",
        },
        ember: {
          300: "#f6cd5f",
          400: "#eeb93e",
          500: "#e09f1d",
          600: "#c89422",
          700: "#8f5f0d",
        },
        paper: "#f4f5f7",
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
        display: ["var(--font-display)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 24px 60px -24px rgba(0, 0, 0, 0.42)",
        glow: "0 0 0 1px rgba(224,159,29,0.38), 0 16px 44px -18px rgba(224,159,29,0.45)",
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
