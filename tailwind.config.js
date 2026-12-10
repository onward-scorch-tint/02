/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f3f2ed",
        paper: "#fbfaf7",
        ink: "#171a18",
        secondary: "#5f655f",
        muted: "#888d86",
        line: "#d9dcd5",
        sage: "#c8d5c6",
        moss: "#647868",
        blue: "#344fdb",
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "Arial", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      letterSpacing: {
        display: "-0.075em",
      },
      maxWidth: {
        shell: "1320px",
      },
    },
  },
  plugins: [],
};
