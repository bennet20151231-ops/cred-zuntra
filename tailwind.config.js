/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cred: {
          black: '#0A0A0A',
          pure: '#000000',
          neon: '#00E676',
          blue: '#00B0FF',
          gold: '#D4AF37',
          white: '#FFFFFF',
          muted: '#666666',
          surface: '#111111',
          'surface-light': '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultrawide: '0.15em',
        wide: '0.08em',
      },
      boxShadow: {
        neopop: '5px 5px 0px 0px rgba(0,230,118,1)',
        'neopop-blue': '5px 5px 0px 0px rgba(0,176,255,1)',
        'neopop-gold': '5px 5px 0px 0px rgba(212,175,55,1)',
        'neopop-white': '5px 5px 0px 0px rgba(255,255,255,1)',
        'neopop-sm': '3px 3px 0px 0px rgba(0,230,118,1)',
        glow: '0 0 40px rgba(0,230,118,0.15)',
        'glow-blue': '0 0 40px rgba(0,176,255,0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
