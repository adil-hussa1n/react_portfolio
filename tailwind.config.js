/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SF Mono', 'Consolas', 'monospace'],
      },
      colors: {
        void: '#060608',
        surface: '#0C0D11',
        elevated: '#12141A',
        hover: '#181B23',
        silver: {
          DEFAULT: '#F4F5F7',
          secondary: '#A1A6B4',
          muted: '#6C7282',
        },
        accent: {
          DEFAULT: '#818CF8',
          strong: '#6366F1',
          soft: 'rgba(129, 140, 248, 0.14)',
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
