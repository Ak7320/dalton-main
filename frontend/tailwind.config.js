/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        primaryText: "#1E1E1E",
        secondaryText: "#222222",
        primaryBlue: "#3155C6",
        darkBlue: "#254CCA",
        header: "#EDF3FC",
        divider: "#6B6B6B",
        answerBorder: "#767676",
        reviewFlag: "#A6192E",
        highlight: "#FFE45C",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "System Sans", "sans-serif"],
      },
      fontSize: {
        body: "16px",
        question: "16px",
        options: "16px",
        buttons: ["14px", "16px"],
        timer: ["16px", "18px"],
      }
    },
  },
  plugins: [],
}
