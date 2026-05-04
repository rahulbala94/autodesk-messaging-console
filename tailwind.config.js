/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08080a",
          900: "#0c0d10",
          850: "#111216",
          800: "#15171c",
          700: "#1c1f25",
          600: "#262a32",
          500: "#3a3f49",
        },
        ember: {
          50:  "#fff5ec",
          100: "#ffe4cc",
          400: "#ff8a3c",
          500: "#ff6b00",
          600: "#e55a00",
          700: "#b34600",
        },
        moss: {
          400: "#5cd6a8",
          500: "#2bbf86",
          600: "#1f9869",
        },
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};
