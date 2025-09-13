/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Lexend Deca", "serif"],
      },
      colors: {
        veryDarkBlue: "#0A0C1B",
        darkGrayishBlue: "#1C1938",
      },
    },
  },
  plugins: [],
};

