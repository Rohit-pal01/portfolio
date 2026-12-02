import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        "surface-alt": "var(--surface-alt)",
        border: "var(--border)",
        "border-light": "var(--border-light)",
        text: "var(--text)",
        muted: "var(--muted)",
        "muted-dark": "var(--muted-dark)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
      },
      fontFamily: {
        display: ["Syncopate", "sans-serif"],
        condensed: ["'Bebas Neue'", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        widest: "0.2em",
        mega: "0.3em",
      },
    },
  },
  plugins: [],
};
export default config;
