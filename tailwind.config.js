/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        positive: "#10B981",
        negative: "#EF4444",
        neutral: "#F59E0B"
      },
      fontFamily: {
        sans: ["var(--font-inter)"]
      }
    }
  },
  plugins: []
};
