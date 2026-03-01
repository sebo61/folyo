/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0A",
        panel: "#111111",
        line: "#262626",
        text: "#F5F5F5",
        muted: "#A3A3A3",
        accent: "#EAEAEA"
      },
      fontFamily: {
        sans: ['"Manrope"', "ui-sans-serif", "sans-serif"]
      },
      boxShadow: {
        card: "0 10px 30px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};
