/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // class-based dark mode toggle
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        accent: "#F59E0B",
      },
    },
  },
  plugins: [],
};
