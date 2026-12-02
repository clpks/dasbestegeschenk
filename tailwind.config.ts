import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14181f',
        paper: '#fafaf8',
        accent: '#b5542b',
      },
    },
  },
  plugins: [],
};

export default config;
