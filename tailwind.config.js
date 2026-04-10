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
        brand: {
          50:  '#f0f7ff',
          100: '#e0effe',
          200: '#b9dffd',
          300: '#7cc4fb',
          400: '#38a3f8',
          500: '#0e87eb',
          600: '#026ac9',
          700: '#0255a3',
          800: '#064886',
          900: '#0b3c6f',
          950: '#07264a',
        },
        neon: {
          cyan:  '#00f5ff',
          blue:  '#0066ff',
          purple:'#7c3aed',
        },
        dark: {
          900: '#020408',
          800: '#060d18',
          700: '#0a1628',
          600: '#0f2040',
          500: '#152b54',
        }
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial':   'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':    'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-grid':         "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230e87eb' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'float':          'float 6s ease-in-out infinite',
        'pulse-glow':     'pulseGlow 2s ease-in-out infinite',
        'slide-up':       'slideUp 0.6s ease-out forwards',
        'fade-in':        'fadeIn 0.8s ease-out forwards',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'border-flow':    'borderFlow 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(14,135,235,0.3)' },
          '50%':      { boxShadow: '0 0 50px rgba(14,135,235,0.8)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        borderFlow: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      boxShadow: {
        'glow-blue':   '0 0 30px rgba(14,135,235,0.4)',
        'glow-cyan':   '0 0 30px rgba(0,245,255,0.4)',
        'glow-purple': '0 0 30px rgba(124,58,237,0.4)',
        'card':        '0 4px 40px rgba(0,0,0,0.4)',
        'glass':       '0 8px 32px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
};
