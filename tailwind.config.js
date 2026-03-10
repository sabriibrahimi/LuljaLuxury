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
        cream: '#FAF7F2',
        'cream-light': '#FDFBF7',
        champagne: '#F7E7CE',
        gold: '#C9A84C',
        'gold-light': '#D4AF6A',
        'gold-pale': '#EDD899',
        'gold-dark': '#A07830',
        ivory: '#FFFFF0',
        'warm-white': '#FFF8F0',
        'dark-text': '#2C2416',
        'medium-text': '#5C4A2A',
        'light-text': '#8B7355',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'serif'],
        playfair: ['var(--font-playfair)', 'serif'],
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
