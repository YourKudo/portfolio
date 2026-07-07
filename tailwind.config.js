/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        sand: "#f5f1ea",
        clay: "#e7dfd4",
        mist: "#f8f7f4",
        accent: "#b77951",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(17, 17, 17, 0.08)",
      },
      fontFamily: {
        sans: ["'Satoshi'", "system-ui", "sans-serif"],
        display: ["'Clash Display'", "'Satoshi'", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        snug: "-0.03em",
      },
    },
  },
  plugins: [],
};
