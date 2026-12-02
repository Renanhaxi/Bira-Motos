/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#070709",
        carbon: {
          950: "#070709",
          900: "#0C0C0F",
          850: "#111115",
          800: "#16161B",
          700: "#1F1F26",
          600: "#2A2A33",
        },
        surface: {
          DEFAULT: "#111115",
          hover: "#17171D",
          elevated: "#1C1C23",
          border: "#24242C",
        },
        bira: {
          black: "#000000",
          red: "#E11D2E",
          redDark: "#BE1223",
          redLight: "#FB3748",
          silver: "#E4E4E7",
          steel: "#A1A1AA",
          amber: "#F59E0B",
          amberLight: "#FBBF24",
          whatsapp: "#25D366",
          whatsappDark: "#1DA851",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        machined:
          "inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 16px 36px -14px rgba(0, 0, 0, 0.8)",
        "machined-hover":
          "inset 0 1px 0 0 rgba(255, 255, 255, 0.16), 0 22px 44px -14px rgba(0, 0, 0, 0.9)",
        "bira-glow":
          "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 10px 26px -6px rgba(225, 29, 46, 0.52)",
      },
      animation: {
        ticker: "ticker 36s linear infinite",
        "sheet-up": "sheetUp 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fadeIn 0.22s ease-out",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        sheetUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
