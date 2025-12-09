/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: Ensure this path correctly points to all files using Tailwind classes.
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Primary color: Optimistic Yellow
        "trip-primary": "#FFC700",
        // Secondary color: Sophisticated Gray
        "trip-secondary": "#4A5568",
        // Background/Light Text color
        "trip-light": "#F7F7F7",
        // Dark Text color
        "trip-dark": "#2D3748",
      },
      // Custom animations
      animation: {
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      // Define keyframes for custom animations
      keyframes: {
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
