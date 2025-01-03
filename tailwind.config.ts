import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary_green: "#166534",
        secondary_green: "#86efac",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        spinSlow: "spin 4.5s linear infinite",
      },
      keyframes: {
        blinkShadow: {
          "0%": {
            filter: "drop-shadow(0px 0px 8px grey)",
          },
          "5%": {
            filter: "drop-shadow(0px 0px 8px lime)",
          },
          "15%": {
            filter: "drop-shadow(0px 0px 7px red)",
          },
          "25%": {
            filter: "drop-shadow(0px 0px 8px blue)",
          },
          "35%": {
            filter: "drop-shadow(0px 0px 7px yellow)",
          },
          "45%": {
            filter: "drop-shadow(0px 0px 8px brown)",
          },
          "55%": {
            filter: "drop-shadow(0px 0px 7px pink)",
          },
          "65%": {
            filter: "drop-shadow(0px 0px 8px skyblue)",
          },
          "75%": {
            filter: "drop-shadow(0px 0px 7px purple)",
          },
          "85%": {
            filter: "drop-shadow(0px 0px 8px white)",
          },
          "95%": {
            filter: "drop-shadow(0px 0px 7px orange)",
          },
          "100%": {
            filter: "drop-shadow(0px 0px 8px grey)",
          },
        },
      },
    },
    container: {
      center: true,
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
