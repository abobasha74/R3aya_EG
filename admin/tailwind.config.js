/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      gridTemplateColumns: {
        auto: "repeat(auto-fill, minmax(200px, 1fr))",
      },

      colors: {
        primary: {
          DEFAULT: "#087F8C",
          hover: "#066873",
          light: "#E3F4F3",
          dark: "#05545C",
        },

        secondary: {
          DEFAULT: "#16A6A1",
          light: "#EAF8F6",
          dark: "#0D817D",
        },

        medical: {
          background: "#F4FAFA",
          surface: "#FFFFFF",
          dark: "#183B45",
          text: "#183B45",
          muted: "#647A80",
          border: "#DCE9E9",
        },

        admin: {
          sidebar: "#087F8C",
          "sidebar-hover": "#066873",
          "sidebar-active": "#DDF3F1",
          background: "#F4FAFA",
          surface: "#FFFFFF",
          text: "#183B45",
          muted: "#647A80",
          border: "#DCE9E9",
        },

        success: "#23865B",
        warning: "#D99524",
        danger: "#D9534F",
      },

      borderRadius: {
        medical: "16px",
      },

      boxShadow: {
        medical: "0 4px 16px rgba(24, 59, 69, 0.07)",
      },
    },
  },

  plugins: [],
};
