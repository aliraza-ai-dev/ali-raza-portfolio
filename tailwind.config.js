/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#FFFFFF',
          900: '#F8FAFC',
          850: '#F1F5F9'
        },
        hud: {
          cyan: '#0284C7',
          blue: '#2563EB',
          teal: '#E0F2FE',
          text: '#0F172A',
          muted: '#475569',
          border: 'rgba(15, 23, 42, 0.09)',
          surface: 'rgba(255, 255, 255, 0.86)'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        'hud-glow': '0 12px 36px -8px rgba(2, 132, 199, 0.18)',
        'hud-card': '0 4px 24px -4px rgba(15, 23, 42, 0.05), 0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        'hud-card-hover': '0 16px 36px -8px rgba(2, 132, 199, 0.14), 0 4px 12px -2px rgba(15, 23, 42, 0.06)'
      },
      animation: {
        'spin-slow': 'spin 48s linear infinite',
        'spin-reverse-slower': 'spin-reverse 72s linear infinite',
        'pulse-glow': 'pulseGlow 6s ease-in-out infinite'
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' }
        }
      }
    }
  },
  plugins: []
};