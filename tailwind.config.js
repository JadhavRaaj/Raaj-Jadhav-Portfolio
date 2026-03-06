/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-black': '#050505', // Deep background
        'cyber-gray': '#1a1a1a',  // Card background
        'cyber-cyan': '#00f0ff',  // Primary accent (Headings)
        'cyber-purple': '#bd00ff', // Secondary accent
        'cyber-text': '#e0e0e0',  // Main text
        'cyber-dim': '#525252',   // Muted text
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'], // For code blocks
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'noise': "url('/assets/noise.png')", // Texture
      }
    },
  },
  plugins: [],
}