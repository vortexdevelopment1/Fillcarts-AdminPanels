/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#123747',
          hover: '#0D2A37',
        },
        secondary: '#527781',
        background: '#FFFFFF',
        neutral: '#F2F3F4',
        action: {
          DEFAULT: '#123747',
          hover: '#0D2A37',
        },
        accent: '#527781',
        surface: '#F2F3F4',
        card: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeRise: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-rise': 'fadeRise 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
