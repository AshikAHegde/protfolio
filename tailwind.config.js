/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050810",
          900: "#0a0f1e",
          850: "#0d1526",
        },
        grid: "#1e2d45",
        text: {
          primary: "#e2e8f0",
          muted: "#64748b",
        },
        accent: {
          green: "#00ff99",
          blue: "#00aaff",
          purple: "#7c3aed",
        },
      },
      fontFamily: {
        syne: ["var(--font-syne)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 34px rgba(0, 255, 153, 0.16)",
        blue: "0 0 30px rgba(0, 170, 255, 0.14)",
      },
    },
  },
  plugins: [],
};
