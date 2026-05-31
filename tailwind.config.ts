import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "var(--forest)",
        "forest-mid": "var(--forest-mid)",
        "forest-deep": "var(--forest-deep)",
        "forest-light": "var(--forest-light)",
        "forest-muted": "var(--forest-muted)",
        gold: "var(--gold)",
        "gold-light": "var(--gold-light)",
        "gold-pale": "var(--gold-pale)",
        "gold-dark": "var(--gold-dark)",
        cream: "var(--cream)",
        "cream-warm": "var(--cream-warm)",
        parchment: "var(--parchment)",
        "emerald-tint": "var(--emerald-tint)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        white: "var(--white)",
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
