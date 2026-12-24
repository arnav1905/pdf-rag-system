
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#0B0F19",
          secondary: "#111827",
          card: "#161D2B",
          border: "#252F40"
        },
        accent: {
          DEFAULT: "#6366F1",
          hover: "#4F46E5"
        }
      }
    }
  },
  plugins: []
}
