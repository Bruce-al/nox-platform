import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { nox: { ink: "#050509", violet: "#8b5cf6", blue: "#38bdf8" } } } },
  plugins: []
} satisfies Config;

