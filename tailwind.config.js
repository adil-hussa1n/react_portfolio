/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SF Mono', 'Consolas', 'monospace'],
      },
      colors: {
        primary: {
          50: '#F7F3FF',
          100: '#EFE7FF',
          200: '#DDCCFF',
          300: '#C4A5FF',
          400: '#A87BFF',
          500: '#915EFF',
          600: '#7C4DE8',
          700: '#6938D6',
          800: '#552BB0',
          900: '#43238C',
        },
        vivid: '#7C3AED',
        ink: {
          DEFAULT: '#0F172A',
          body: '#475569',
          muted: '#64748B',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F8FAFC',
          tint: '#FAF9FF',
        },
      },
      borderRadius: {
        control: '0.75rem',
        tile: '0.75rem',
        card: '1rem',
      },
      maxWidth: {
        site: '1240px',
      },
    },
  },
  plugins: [],
};
