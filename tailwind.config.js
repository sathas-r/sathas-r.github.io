/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          950: '#050814',
          900: '#080D1F',
          850: '#0C1329',
          800: '#111A36',
          700: '#1B274A',
        },
        accent: {
          blue: '#3B82F6',
          sky: '#38BDF8',
          violet: '#8B5CF6',
          indigo: '#6366F1',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(99, 102, 241, 0.35)',
        'glow-sm': '0 0 24px -8px rgba(59, 130, 246, 0.3)',
        card: '0 10px 40px -15px rgba(2, 6, 23, 0.65)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(15, 23, 42, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
