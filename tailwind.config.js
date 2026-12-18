/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./src/**/*.{js,ts,jsx,tsx,html}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        swiss: {
          paper: '#fafaf9',
          surface: '#ffffff',
          subtle: '#f4f4f2',
          ink: '#0c0c0e',
          muted: '#52525b',
          border: '#e4e4e7',
          borderHover: '#a1a1aa',
          teal: '#0f766e',
          tealHover: '#115e59',
          tealTint: '#f0fdfa'
        }
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        editorial: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"]
      }
    }
  },
  plugins: []
};
