/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f4f1ea",
        ink: "#20231f",
        muted: "#77796f",
        line: "#d9d5ca",
        acid: "#d8f36a",
        clay: "#e46b45",
        moss: "#dce0d2",
      },
      fontFamily: {
        sans: ["DM Sans", "Arial", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
        mono: ["DM Mono", "monospace"],
      },
      letterSpacing: {
        tighter2: "-0.085em",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(32, 35, 31, 0.10)",
      },
    },
  },
  plugins: [],
};
