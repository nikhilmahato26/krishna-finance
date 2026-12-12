import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#002B36',
          dark: '#001E29',
          emerald: '#00875F',
          'emerald-hover': '#006E4D',
          teal: '#00CFC1',
          mint: '#E8F8F3',
          surface: '#F5F8FA',
          ink: '#101828',
          muted: '#667085',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(0, 30, 41, 0.06), 0 2px 8px -2px rgba(0, 30, 41, 0.04)',
        elevated: '0 16px 40px -8px rgba(0, 30, 41, 0.12), 0 4px 12px -4px rgba(0, 30, 41, 0.06)',
        panel: '0 8px 30px rgba(0, 43, 54, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
