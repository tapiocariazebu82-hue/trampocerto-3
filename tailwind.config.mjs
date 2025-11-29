/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7c3aed",
        secondary: "#fbbf24",
        dark: "#020617"
      },
      boxShadow: {
        glow: "0 0 35px rgba(124,58,237,0.65)"
      }
    }
  },
  plugins: []
};
