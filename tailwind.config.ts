import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#fdf6ee',
        surface: '#ffffff',
        'text-primary': '#2d2d2d',
        'text-muted': '#b08070',
        accent: '#e07a5f',
        'accent-light': '#fce8e2',
        border: '#f0e8e0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
