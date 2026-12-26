import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        black: "#0a0a0a",
        coal: "#161514",
        edge: "#322f2c",
        ash: "#a8a298",
        bone: "#f3eee4",
        orange: "#ff5a14",
        teal: "#075056",
      },
      fontFamily: { sans: ["var(--font-archivo)", "system-ui", "sans-serif"] },
      fontSize: { lead: ["clamp(1.1rem, 1.5vw, 1.35rem)", { lineHeight: "1.5" }] },
      maxWidth: { page: "1560px" },
    },
  },
  plugins: [],
};

export default config;
