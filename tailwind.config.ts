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
        // Palette taken from the supplied logo: deep blue, logo red, banner green and gold.
        // `orange` keeps its legacy class name so existing components inherit the new brand red.
        navy: {
          DEFAULT: "#173A6B",
          50: "#F1F5FB",
          100: "#E0EAF6",
          200: "#C2D5EB",
          300: "#96B7DB",
          400: "#6492C4",
          500: "#3F70A9",
          600: "#2C588C",
          700: "#234873",
          800: "#1D3B5F",
          900: "#142F54",
          950: "#0B2342",
        },
        orange: {
          DEFAULT: "#D32F2F",
          50: "#FEF2F2",
          100: "#FDE2E2",
          200: "#FBC5C5",
          300: "#F79C9C",
          400: "#F26B6B",
          500: "#E23C3C",
          600: "#C62828",
          700: "#A61E1E",
          800: "#861A1A",
          900: "#6F1818",
        },
        green: {
          DEFAULT: "#1E7A45",
          50: "#F0F9F3",
          100: "#DCF1E3",
          200: "#BBE3C9",
          300: "#8BCEA5",
          400: "#54B27B",
          500: "#2F955C",
          600: "#1E7A45",
          700: "#19643A",
          800: "#165031",
          900: "#13412A",
        },
        gold: {
          DEFAULT: "#E8B94A",
          50: "#FEFAF0",
          100: "#FCF3D7",
          200: "#F8E5AC",
          300: "#F3D377",
          400: "#EDC24F",
          500: "#E8B94A",
          600: "#C9972B",
          700: "#A77922",
          800: "#855F20",
          900: "#6D4E1E",
        },
        ink: "#1B2430",
        mist: "#F7F4EC",
        cream: "#F7F4EC",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "var(--font-devanagari)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "var(--font-sans)",
          "var(--font-devanagari)",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(23, 58, 107, 0.12)",
        card: "0 14px 45px -18px rgba(23, 58, 107, 0.18)",
        lift: "0 24px 60px -20px rgba(23, 58, 107, 0.28)",
        orange: "0 18px 40px -16px rgba(211, 47, 47, 0.5)",
        gold: "0 18px 40px -16px rgba(232, 185, 74, 0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #0B2342 0%, #173A6B 55%, #1D3B5F 100%)",
        "orange-gradient": "linear-gradient(120deg, #D32F2F 0%, #C62828 50%, #A61E1E 100%)",
        "logo-gradient": "linear-gradient(90deg, #D32F2F 0%, #D32F2F 33%, #E8B94A 33%, #E8B94A 66%, #1E7A45 66%, #1E7A45 100%)",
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
