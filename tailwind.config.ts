import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080B12",
        panel: "#0F1421",
        panelSoft: "#151B2A",
        line: "#27324A",
        text: "#EAF2FF",
        textMuted: "#A9B7D3",
        brand: "#3CE2C2",
        brandStrong: "#15C7A5",
        accent: "#7AA8FF"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(60,226,194,0.25), 0 14px 40px rgba(6,12,24,0.55)",
        card: "0 12px 30px rgba(1, 5, 16, 0.55)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(125, 157, 220, 0.12) 1px, transparent 0)",
        halo: "radial-gradient(60% 70% at 50% 20%, rgba(60,226,194,0.18), rgba(8,11,18,0))"
      }
    }
  },
  plugins: []
};

export default config;