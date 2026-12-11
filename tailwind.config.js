/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./app.js"],
  theme: {
    extend: {
      fontFamily: {
        geist: ["Geist", "Prompt", "sans-serif"],
      },
    },
  },
};
