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
        canvas: '#FFFFFF',
        surface: '#F8FAFC',
        ink: '#0F172A',
        brand: {
          cyan: '#00B4E6',
          blue: '#2563EB',
          violet: '#7C3AED',
          purple: '#C026D3',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00B4E6 0%, #2563EB 38%, #7C3AED 72%, #C026D3 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(0,180,230,0.10) 0%, rgba(37,99,235,0.08) 45%, rgba(192,38,211,0.10) 100%)',
        'radial-glow': 'radial-gradient(circle at center, rgba(37,99,235,0.09) 0%, rgba(124,58,237,0.05) 42%, rgba(255,255,255,0) 72%)',
      },
      boxShadow: {
        glow: '0 14px 34px -10px rgba(37, 99, 235, 0.35), 0 8px 20px -8px rgba(192, 38, 211, 0.24)',
        'glow-sm': '0 10px 24px -8px rgba(37, 99, 235, 0.28)',
        card: '0 12px 36px -14px rgba(15, 23, 42, 0.08), 0 2px 8px -2px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 24px 48px -18px rgba(37, 99, 235, 0.16), 0 8px 20px -10px rgba(15, 23, 42, 0.06)',
      },
      animation: {
        'float-slow': 'floatSlow 10s ease-in-out infinite',
        'float-delayed': 'floatSlow 12s ease-in-out 2.5s infinite',
        'pulse-soft': 'pulseSoft 5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -14px, 0) scale(1.03)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
};
