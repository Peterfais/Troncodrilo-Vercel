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
        // Paleta de colores estilo cartoon/pop art para Troncodrilo
        primary: {
          50: "#fef3c7",
          100: "#fde68a",
          200: "#fcd34d",
          300: "#fbbf24",
          400: "#f59e0b",
          500: "#d97706",
          600: "#b45309",
          700: "#92400e",
          800: "#78350f",
          900: "#451a03",
        },
        accent: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        cartoon: {
          pink: "#FF6B9D",
          yellow: "#FFE66D",
          blue: "#4ECDC4",
          orange: "#FF8C42",
          purple: "#A855F7",
          red: "#FF6B6B",
          green: "#2D8B4E",       // Verde Troncodrilo (principal)
          "green-light": "#4CAF50", // Verde claro
          brown: "#6D4C2A",       // Marrón Troncodrilo (secundario)
          "brown-light": "#8B6914", // Marrón claro / dorado
          dark: "#2D3436",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        cartoon: "1.5rem",
      },
      boxShadow: {
        cartoon: "4px 4px 0px 0px rgba(0,0,0,0.9)",
        "cartoon-lg": "6px 6px 0px 0px rgba(0,0,0,0.9)",
        "cartoon-hover": "2px 2px 0px 0px rgba(0,0,0,0.9)",
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
