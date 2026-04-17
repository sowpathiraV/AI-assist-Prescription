/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2fbf7",
          100: "#d8f3e6",
          200: "#afe6ca",
          300: "#7bd5aa",
          400: "#48bd87",
          500: "#249d68",
          600: "#187f55",
          700: "#156545",
          800: "#145038",
          900: "#12422f"
        },
        ink: "#10231a",
        warm: "#fff8ef"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(16, 35, 26, 0.12)"
      }
    }
  },
  plugins: []
};
