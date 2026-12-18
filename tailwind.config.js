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
        brand: {
          bg: '#fbf8f5',
          surface: '#ffffff',
          card: '#fdfbf9',
          border: '#eae4dc',
          accent: '#c05c2a',
          accentHover: '#ab4f22',
          textPrimary: '#1a1816',
          textSecondary: '#6e6962',
          textMuted: '#9e978e',
          tagBg: '#f4efe8'
        },
        portfolio: {
          canvas: '#ffffff',
          ink: '#14162b',
          muted: '#474a63',
          surface: '#f0f0f7',
          surfaceSubtle: '#f6f6fb',
          hairline: '#e6e6ef',
          indigo: '#4f46e5',
          indigoHover: '#4338ca',
          indigoDark: '#33308f',
          lavenderBg: '#efeefe',
          lavenderInk: '#33365a',
          peachBg: '#fff0e8',
          peachInk: '#5a3a2a',
          mintBg: '#e6f6ee',
          mintInk: '#23503b',
          butterBg: '#fff7d9',
          butterInk: '#54481a'
        }
      },
      fontFamily: {
        serif: ["'Newsreader'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        headline: ["'Newsreader'", "Georgia", "serif"],
        body: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        'soft': '0 2px 16px rgba(50, 40, 30, 0.04)',
        'card': '0 10px 25px -5px rgba(50, 40, 30, 0.05)'
      }
    }
  },
  plugins: []
};
