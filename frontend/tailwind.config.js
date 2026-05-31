/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0d1117",
        surface: "#161b22",
        border: "#30363d",
        accent: "#00d4aa",
        accentHover: "#00b894",
        textPrimary: "#e6edf3",
        textMuted: "#8b949e",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 15px rgba(0, 212, 170, 0.2)",
        "glow-soft": "0 0 20px rgba(0, 212, 170, 0.15)",
      },
    },
  },
  plugins: [],
};
