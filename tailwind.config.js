/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff5c00', // Bright orange
          dark: '#a33b00',    // Burnt orange
          light: '#fff4ed',   // Very light orange for backgrounds
        },
        secondary: {
          DEFAULT: '#111827', // Dark gray/black
          light: '#4b5563',   // Medium gray
          lighter: '#9ca3af', // Light gray
        },
        surface: {
          DEFAULT: '#f9fafb', // Off-white
          white: '#ffffff',
        },
        success: '#22c55e',   // WhatsApp green
      },
      fontFamily: {
        sans: ['"Outfit"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
