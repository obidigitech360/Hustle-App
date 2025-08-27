/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#161622",
        secondary: {
          DEFAULT: "#FF9C01",
          100: "#FF9001",
          200: "#FF8E01",
        },
        black: {
          DEFAULT: "#000",
          100: "#1E1E2D",
          200: "#232533",
        },
        gray: {
          100: "#CDCDE0",
        },
        whatsapp: {
          light: '#25D366',
          DEFAULT: '#128C7E',
          dark: '#075E54',
        }
      },
      fontFamily: {
        Inthin: ["Inter-Thin", "sans-serif"],
        Inextralight: ["Inter-ExtraLight", "sans-serif"],
        Inlight: ["Inter-Light", "sans-serif"],
        Inregular: ["Inter-Regular", "sans-serif"],
        Inmedium: ["Inter-Medium", "sans-serif"],
        Insemibold: ["Inter-SemiBold", "sans-serif"],
        Interbold: ["Inter-Bold", "sans-serif"],
        InterExtrabold: ["Inter-ExtraBold", "sans-serif"],
        Interblack: ["Inter-Black", "sans-serif"], // Fixed key
        Intalic: ["Inter-Italic", "sans-serif"],
      },
    },
  },
  plugins: [],
};
