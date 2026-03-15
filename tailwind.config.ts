import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ec9c13',
        'background-light': '#f8f7f6',
        'background-dark': '#181511',
        'accent-gold': '#b9af9d',
        charcoal: '#27231c',
        'accent-iron': '#3d3831',
        'accent-charcoal': '#1a1611',
        stone: '#2d2820',
        wood: '#3d3326',
      },
      fontFamily: {
        display: ['var(--font-newsreader)', 'Newsreader', 'serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
export default config
