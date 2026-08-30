import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        school: '#1e3a8a',
        soft: '#eef2ff',
        accent: '#fb923c',
        card: '#f8fafc',
      },
      boxShadow: {
        card: '0 24px 60px rgba(15,23,42,0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
