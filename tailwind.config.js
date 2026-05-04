/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ember: {
          50:  "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          400: "#fb923c",
          500: "#ea580c",
          600: "#c2410c",
          700: "#9a3412",
        },
        moss: {
          50:  "#f0fdf4",
          400: "#22c55e",
          500: "#16a34a",
          600: "#15803d",
        },
      },
      boxShadow: {
        card: "0 1px 0 rgba(28,25,23,0.04), 0 1px 2px rgba(28,25,23,0.05)",
        cardHover: "0 1px 0 rgba(28,25,23,0.04), 0 4px 12px -4px rgba(28,25,23,0.10)",
      },
    },
  },
  plugins: [],
};
