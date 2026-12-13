/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        obsidian: '#050508',
        charcoal: '#0B0D14',
        surface: '#111420',
        brand: {
          cyan: '#00D4FF',
          blue: '#3B82F6',
          violet: '#8B5CF6',
          purple: '#D946EF',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00D4FF 0%, #3B82F6 38%, #8B5CF6 72%, #D946EF 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(0,212,255,0.16) 0%, rgba(59,130,246,0.12) 45%, rgba(217,70,239,0.16) 100%)',
        'radial-glow': 'radial-gradient(circle at center, rgba(59,130,246,0.22) 0%, rgba(139,92,246,0.12) 38%, rgba(5,5,8,0) 70%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(59, 130, 246, 0.45), 0 0 24px -8px rgba(217, 70, 239, 0.35)',
        'glow-sm': '0 0 22px -6px rgba(0, 212, 255, 0.35)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-delayed': 'floatSlow 11s ease-in-out 2.5s infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -18px, 0) scale(1.04)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
};
