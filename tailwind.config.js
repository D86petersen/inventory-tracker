/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
            "primary": "#005A9C",
            "background-light": "#F4F6F8",
            "background-dark": "#101922",
            "success": "#28A745",
            "danger": "#DC3545",
            "warning": "#FFC107",
            "text-light": "#343A40",
            "text-dark": "#E5E7EB",
            "card-light": "#FFFFFF",
            "card-dark": "#1F2937",
            "border-light": "#E5E7EB",
            "border-dark": "#374151"
        },
        fontFamily: {
            "display": ["Manrope", "sans-serif"]
        },
        borderRadius: {
            "DEFAULT": "0.5rem",
            "lg": "0.75rem",
            "xl": "1rem",
            "full": "9999px"
        },
    },
  },
  plugins: [],
}
