import { type Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-round)", "ui-rounded", "system-ui", "sans-serif"],
      },
      colors: {
        ground: "var(--ground)",
        raised: "var(--raised)",
        ink: { DEFAULT: "var(--ink)", 2: "var(--ink-2)", 3: "var(--ink-3)" },
        accent: "var(--accent)",
      },
      borderRadius: { s: "10px", m: "16px", l: "24px" },
      transitionTimingFunction: { out: "cubic-bezier(0.16, 1, 0.3, 1)" },
    },
  },
  plugins: [],
} satisfies Config;
