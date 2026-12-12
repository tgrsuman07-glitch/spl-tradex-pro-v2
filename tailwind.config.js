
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
          blue: "#087BFF",
          electric: "#00B8FF",
          green: "#39FF14",
          dark: "#020817",
          light: "#A8B8CC",
          background: "#020817",
          surface: "#061226",
          card: "#07152B",
          elevated: "#0B1D36",
          border: "#123B65",
          text: "#FFFFFF",
          secondary: "#A8B8CC",
          muted: "#71839B",
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        premium: "0 12px 40px rgba(0, 0, 0, 0.25)",
        glow: "0 0 25px rgba(8, 123, 255, 0.22)",
        "green-glow": "0 0 25px rgba(57, 255, 20, 0.15)",
        "blue-glow": "0 0 25px rgba(0, 184, 255, 0.18)",
      },
      backgroundImage: {
        "tradex-gradient":
          "linear-gradient(135deg, #087BFF, #00B8FF)",
        "tradex-green-gradient":
          "linear-gradient(135deg, #39FF14, #22C55E)",
        "tradex-dark-gradient":
          "linear-gradient(145deg, #0B1D36, #061226)",
      },
    },
  },
  plugins: [],
};
