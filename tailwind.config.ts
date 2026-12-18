import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: {
            primary: "#020617",
            secondary: "#0e252d",
            tertiary: "#143640",
          },
          border: "#24555f",
          accent: {
            primary: "#14b8b8",
            secondary: "#22d3ee",
            tertiary: "#67e8f9",
          },
          text: {
            primary: "#ecfeff",
            secondary: "#94d8d8",
            muted: "#86b0b0",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
