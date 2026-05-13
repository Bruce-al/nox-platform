import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nox: {
          ink: "#050509",
          panel: "rgba(18,18,32,0.72)",
          violet: "#8b5cf6",
          blue: "#38bdf8",
          pink: "#ec4899"
        }
      },
      boxShadow: {
        glow: "0 0 44px rgba(139,92,246,.30)"
      }
    }
  },
  plugins: []
};
export default config;

