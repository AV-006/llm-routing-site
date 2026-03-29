import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-satoshi-display)", "sans-serif"],
        mono: ["var(--font-satoshi-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
