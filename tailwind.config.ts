import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#101D35",
          50: "#F3F5F8",
          100: "#E4E8EF",
          200: "#C8D0DF",
          300: "#9EACC4",
          400: "#6E81A3",
          500: "#4A5E80",
          600: "#334663",
          700: "#243450",
          800: "#18273E",
          900: "#101D35",
          950: "#0A1326",
        },
        orange: {
          DEFAULT: "#F47B20",
          50: "#FFF5ED",
          100: "#FEE7D3",
          200: "#FCCBA6",
          300: "#FAA96F",
          400: "#F78B43",
          500: "#F47B20",
          600: "#DE5D0A",
          700: "#B74609",
          800: "#913A10",
          900: "#76310F",
        },
        ink: "#182235",
        mist: "#F5F7FA",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(16, 29, 53, 0.12)",
        card: "0 14px 45px -18px rgba(16, 29, 53, 0.18)",
        lift: "0 24px 60px -20px rgba(16, 29, 53, 0.28)",
        orange: "0 18px 40px -16px rgba(244, 123, 32, 0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #101D35 0%, #18273E 55%, #0A1326 100%)",
        "orange-gradient": "linear-gradient(120deg, #F47B20 0%, #F78B43 50%, #FAA96F 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
