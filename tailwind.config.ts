import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        forge: {
          obsidian: "#07090E",
          charcoal: "#0E131D",
          slate: "#161E2E",
          parchment: "#FBF9F5",
          ivory: "#F2ECE1",
          amber: "#F59E0B",
          bronze: "#B45309",
          ember: "#EA580C",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
