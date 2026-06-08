import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        memorial: {
          black: "#111111",
          charcoal: "#2B2B2B",
          ivory: "#F5F1E8",
          gold: "#BFA46F",
          red: "#7A1E1E",
          mist: "#D9D9D9"
        }
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"]
      },
      boxShadow: {
        memorial: "0 20px 60px rgba(17, 17, 17, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
