/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#080808',
          900: '#0B0B0B',
          850: '#101010',
          800: '#151515',
          700: '#1C1C1C',
        },
        ember: {
          DEFAULT: '#FF6A00',
          deep: '#E85D00',
          glow: '#FF8A33',
        },
        mute: '#A0A0A0',
        line: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      spacing: {
        '28': '7rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
};
