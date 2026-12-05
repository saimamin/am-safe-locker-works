import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          800: "#141414",
          900: "#070707",
          950: "#000000",
        },
        steel: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
        navy: {
          50: "#eef4ff",
          100: "#d9e8ff",
          200: "#bcd8ff",
          300: "#8ec2ff",
          400: "#549eff",
          500: "#2b7aff",
          600: "#145bf5",
          700: "#0d47d8",
          800: "#1038ae",
          900: "#123088",
          950: "#0a1b4e",
        },
        brass: {
          200: "#f7dfb0",
          300: "#f1cf86",
          400: "#e2b251",
          500: "#c68b24",
          600: "#a36d14",
          700: "#7f530d",
        },
        cobalt: {
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
        },
        ember: {
          400: "#e2b251",
          500: "#c68b24",
          600: "#a36d14",
          700: "#7f530d",
        },
        paper: "#e6eaf0",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 24px 60px -24px rgba(8, 19, 41, 0.35)",
        "lift-dark": "0 28px 70px -20px rgba(0, 0, 0, 0.72)",
        glow: "0 0 0 1px rgba(198,139,36,0.45), 0 18px 46px -18px rgba(226,178,81,0.45)",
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
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
