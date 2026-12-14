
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
          // Dynamic theme colors
          background: "var(--tx-bg)",
          dark: "var(--tx-bg)",
          surface: "var(--tx-surface)",
          card: "var(--tx-card)",
          elevated: "var(--tx-card-elevated)",

          // Brand colors
          blue: "var(--tx-blue)",
          electric: "var(--tx-electric)",
          cyan: "var(--tx-cyan)",

          // Accent colors
          green: "var(--tx-green)",
          emerald: "var(--tx-emerald)",
          gold: "var(--tx-gold)",
          purple: "var(--tx-purple)",

          // Typography
          text: "var(--tx-text)",
          light: "var(--tx-secondary)",
          secondary: "var(--tx-secondary)",
          muted: "var(--tx-muted)",

          // Borders
          border: "var(--tx-border)",

          // Status
          success: "var(--tx-success)",
          warning: "var(--tx-warning)",
          danger: "var(--tx-danger)",
        },
      },

      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      boxShadow: {
        premium: "var(--tx-shadow-card)",

        glow: "0 0 28px rgba(39, 191, 255, 0.22)",

        "green-glow":
          "0 0 26px rgba(32, 230, 161, 0.22)",

        "blue-glow":
          "0 0 28px rgba(39, 191, 255, 0.22)",

        "gold-glow":
          "0 0 25px rgba(245, 189, 85, 0.16)",

        "card-premium":
          "var(--tx-shadow-card)",
      },

      backgroundImage: {
        "tradex-gradient":
          "linear-gradient(135deg, var(--tx-blue), var(--tx-electric))",

        "tradex-green-gradient":
          "linear-gradient(135deg, var(--tx-green), var(--tx-emerald))",

        "tradex-dark-gradient":
          "linear-gradient(145deg, var(--tx-card-elevated), var(--tx-surface))",

        "tradex-gold-gradient":
          "linear-gradient(135deg, var(--tx-gold), #E69B24)",

        "tradex-panel-gradient":
          "linear-gradient(145deg, var(--tx-card-elevated), var(--tx-surface))",
      },

      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },

      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
      },
    },
  },

  plugins: [],
};
