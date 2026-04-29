import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        "panel-glow": "0 0 0 1px rgba(148, 163, 184, 0.12), 0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      colors: {
        firewall: {
          bg: "#050608",
          panel: "#0b0f14",
          muted: "#8a94a6",
          line: "rgba(148, 163, 184, 0.16)",
          cyan: "#59d7f3",
          green: "#6ee7b7",
          amber: "#f5c15c",
          red: "#ff6b6b",
          violet: "#9b8cff",
        },
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
