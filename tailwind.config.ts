import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        felt: {
          950: "#081f14",
          900: "#0b281a",
          800: "#0f3322",
          700: "#113b27",
          600: "#174b32",
        },
        gold: {
          100: "#f8ecc5",
          200: "#f0d994",
          300: "#e5b94c",
          400: "#d4a843",
          500: "#b98a2f",
          600: "#946a20",
        },
        ivory: "#f5f2eb",
        cream: "#f3ead8",
        wood: {
          950: "#1d0f08",
          900: "#2b170e",
          800: "#3e2215",
          700: "#5a3420",
        },
        match: {
          red: "#c93b2b",
          ember: "#f07a63",
          wood: "#d9b483",
          grain: "#b98a57",
        },
        ink: "#17281d",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        15: "0.15",
        18: "0.18",
        22: "0.22",
        35: "0.35",
        45: "0.45",
        55: "0.55",
        65: "0.65",
        85: "0.85",
      },
      boxShadow: {
        card: "0 24px 60px -28px rgba(0, 0, 0, 0.85), 0 2px 0 rgba(255, 255, 255, 0.35) inset",
      },
    },
  },
  plugins: [],
};

export default config;
