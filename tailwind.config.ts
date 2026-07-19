import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0E1A",
        panel: "#10172B",
        panel2: "#151D36",
        hairline: "#232B45",
        accent: "#2F6FED",
        amber: "#F5A623",
        text: "#E9ECF4",
        muted: "#8C93A8",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        grid: "linear-gradient(#232B45 1px, transparent 1px), linear-gradient(90deg, #232B45 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
