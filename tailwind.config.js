/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FAF6F0",
          deep: "#F2EAE0",
        },
        paper: "#FFFDF9",
        maroon: {
          DEFAULT: "#6B1D2A",
          dark: "#4B121C",
          soft: "#8D2B3B",
        },
        gold: {
          DEFAULT: "#C6A25B",
          light: "#E6CFA0",
          dark: "#9B7834",
        },
        charcoal: "#2A2422",
        muted: "#6E625D",
        borderHeritage: "#E5D9C8",
        success: "#2E6B4E",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ['"Playfair Display"', "serif"],
        embroidery: ['"Cormorant Garamond"', "serif"],
      },
      boxShadow: {
        heritageSm: "0 4px 14px rgba(42, 36, 34, 0.06)",
        heritageMd: "0 12px 32px rgba(75, 18, 28, 0.12)",
      },
      borderRadius: {
        heritage: "16px",
      },
    },
  },
  plugins: [],
};
