
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tradex: {
          blue: "#2563EB",
          green: "#16A34A",
          dark: "#0F172A",
          light: "#F8FAFC",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        premium: "0 12px 40px rgba(15, 23, 42, 0.08)",
        glow: "0 0 25px rgba(37, 99, 235, 0.15)",
      },
    },
  },
  plugins: [],
};
