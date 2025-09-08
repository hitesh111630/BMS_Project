/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0f1419",
        panel: "#121920",
        card: "#18222b",
        text: "#d8e1e8",
        muted: "#94a3b8",
        accent: "#55e7f0",
        good: "#3de5a4",
        warn: "#ffd166",
        bad: "#ef476f",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

