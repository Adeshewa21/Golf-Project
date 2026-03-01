/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      xs: "375px",
      sm: "520px",
      tablet: "768px",
      md: "900px",
      lg: "1200px",
      xl: "1500px",
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        // HackMotion-style palette: dark backgrounds + teal accent
        primary: "#00D4AA",
        "primary-dark": "#00B894",
        "primary-light": "#00E5BF",
        secondary: "#6B7280",
        accent: "#00D4AA",
        "dark": "#0a0a0a",
        "dark-900": "#111827",
        "dark-800": "#1f2937",
      },
    },
  },
  plugins: [],
};
