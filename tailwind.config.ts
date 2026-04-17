import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          elevated: "rgb(var(--surface-elevated) / <alpha-value>)",
        },
        accent: {
          cyan: "rgb(var(--accent-cyan) / <alpha-value>)",
          lime: "rgb(var(--accent-lime) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "mesh-dark":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgb(var(--accent-cyan) / 0.15), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgb(var(--accent-lime) / 0.08), transparent)",
        "mesh-light":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgb(59 130 246 / 0.12), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgb(139 92 246 / 0.08), transparent)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgb(var(--accent-cyan) / 0.45)",
        "glow-lime": "0 0 32px -8px rgb(var(--accent-lime) / 0.4)",
        card: "0 24px 48px -24px rgb(0 0 0 / 0.45)",
      },
      transitionTimingFunction: {
        "in-out-smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
