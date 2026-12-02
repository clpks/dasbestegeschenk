import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14181f',
        paper: '#fafaf8',
        accent: '#b5542b',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
      },
    },
  },
  plugins: [],
};

export default config;
