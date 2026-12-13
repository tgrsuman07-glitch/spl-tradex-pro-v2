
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
          // Primary brand colors
          blue: "#087BFF",
          electric: "#00D9FF",
          cyan: "#00D9FF",

          // Green accent
          green: "#00D99A",
          emerald: "#00D99A",

          // Dark theme
          dark: "#020817",
          background: "#020817",
          surface: "#06152A",
          card: "#071D35",
          elevated: "#0A2340",

          // Text colors
          light: "#A8B8CC",
          text: "#F4F8FF",
          secondary: "#A8B8CC",
          muted: "#71839B",

          // Borders
          border: "#173A5C",

          // Status colors
          success: "#00D99A",
          warning: "#FFC247",
          danger: "#FF5D73",

          // Premium accents
          gold: "#FFC247",
          purple: "#9B6BFF",
        },
      },

      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      boxShadow: {
        premium: "0 12px 40px rgba(0, 0, 0, 0.30)",

        glow: "0 0 25px rgba(8, 123, 255, 0.22)",

        "green-glow":
          "0 0 25px rgba(0, 217, 154, 0.18)",

        "blue-glow":
          "0 0 25px rgba(0, 217, 255, 0.18)",

        "gold-glow":
          "0 0 25px rgba(255, 194, 71, 0.16)",

        "card-premium":
          "0 18px 45px rgba(0, 0, 0, 0.25)",
      },

      backgroundImage: {
        "tradex-gradient":
          "linear-gradient(135deg, #087BFF, #00D9FF)",

        "tradex-green-gradient":
          "linear-gradient(135deg, #00D99A, #00A878)",

        "tradex-dark-gradient":
          "linear-gradient(145deg, #0A2340, #06152A)",

        "tradex-gold-gradient":
          "linear-gradient(135deg, #FFC247, #E69B24)",

        "tradex-panel-gradient":
          "linear-gradient(145deg, rgba(10,35,64,0.95), rgba(6,21,42,0.95))",
      },

      transitionTimingFunction: {
        "premium": "cubic-bezier(0.22, 1, 0.36, 1)",
      },

      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
      },
    },
  },

  plugins: [],
};
