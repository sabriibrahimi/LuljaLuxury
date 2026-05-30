/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F8F3EB',
        'cream-light': '#FFFAF2',
        champagne: '#EADCC6',
        gold: '#B88A3B',
        'gold-light': '#DFC27D',
        'gold-pale': '#F2E4BD',
        'gold-dark': '#8A642B',
        ivory: '#FFFAF2',
        'warm-white': '#FFFDF8',
        'dark-text': '#16120D',
        'medium-text': '#514534',
        'light-text': '#756753',
        ink: '#3B2D24',
        wine: '#4D1720',
        sage: '#59685F',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'serif'],
        playfair: ['var(--font-playfair)', 'serif'],
        luxury: ['var(--font-luxury)', 'serif'],
        lato: ['var(--font-lato)', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 1.2s ease-out forwards',
        'fade-in': 'fadeIn 1.5s ease-out forwards',
        'fade-in-slow': 'fadeIn 2.5s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        luxury: '0 8px 40px rgba(201, 168, 76, 0.15), 0 2px 10px rgba(0,0,0,0.08)',
        'luxury-hover': '0 16px 60px rgba(201, 168, 76, 0.25), 0 4px 20px rgba(0,0,0,0.12)',
        'card': '0 4px 30px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 12px 50px rgba(201, 168, 76, 0.2)',
      },
    },
  },
  plugins: [],
}
