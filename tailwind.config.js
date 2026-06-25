/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        cream: "#f8f4ed",
        gold: "#c9a961",
        bronze: "#8a5b3f",
        graphite: "#57534e",
        line: "#ddd4c7",
        champagne: "#f2e7d3"
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
