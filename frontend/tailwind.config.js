/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  safelist: [
    'stagger-1',
    'stagger-2',
    'stagger-3',
    'stagger-4',
    'stagger-5',
    'stagger-6',
    // node colors used dynamically in lesson tree
    'btn-3d-primary',
    'btn-3d-success',
    'btn-3d-danger',
    'btn-3d-warning',
    'btn-3d-neutral',
    'btn-3d-xp',
  ],
  theme: {
    extend: {
      colors: {
        // Brand — Indigo / Blue
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // XP / Gold
        xp: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
        },
        // Streak / Fire
        streak: {
          50: '#fff7ed',
          100: '#ffedd5',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        // Lives / Heart
        lives: {
          50: '#fef2f2',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        // Success (correct answer)
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        // Wrong (incorrect answer)
        wrong: {
          50: '#fef2f2',
          100: '#fee2e2',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        // Dark-mode surfaces — deep indigo-navy instead of flat slate
        night: {
          50:  '#e8eeff',
          100: '#c9d6f5',
          200: '#94a9d8',
          300: '#6b83bb',
          400: '#3f5590',
          500: '#2a3c6d',
          600: '#1c2b4d',
          700: '#16223f',
          800: '#101a33',
          900: '#0a1122',
          950: '#070b1a',
        },
        // Neon accents for dark-mode highlights
        neon: {
          teal:   '#2dd4bf',
          cyan:   '#22d3ee',
          blue:   '#60a5fa',
          violet: '#c084fc',
          pink:   '#f472b6',
        },
      },
      screens: {
        xs: '480px',
      },
      boxShadow: {
        // 3D button shadows — Duolingo-style
        '3d-primary': '0 4px 0 0 #1d4ed8',
        '3d-primary-active': '0 0 0 0 #1d4ed8',
        '3d-success': '0 4px 0 0 #15803d',
        '3d-success-active': '0 0 0 0 #15803d',
        '3d-danger': '0 4px 0 0 #b91c1c',
        '3d-danger-active': '0 0 0 0 #b91c1c',
        '3d-warning': '0 4px 0 0 #c2410c',
        '3d-warning-active': '0 0 0 0 #c2410c',
        '3d-neutral': '0 4px 0 0 #cbd5e1',
        '3d-neutral-dark': '0 4px 0 0 #334155',
        '3d-xp': '0 4px 0 0 #a16207',
        '3d-node': '0 6px 0 0 rgba(0,0,0,0.12)',
        '3d-node-locked': '0 4px 0 0 #94a3b8',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(18px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(37, 99, 235, 0.45)' },
          '70%': { boxShadow: '0 0 0 12px rgba(37, 99, 235, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37, 99, 235, 0)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'flame-flicker': {
          '0%, 100%': { transform: 'scale(1) rotate(-2deg)', opacity: '1' },
          '50%': { transform: 'scale(1.08) rotate(2deg)', opacity: '0.92' },
        },
        'aurora-drift': {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '33%': { transform: 'translate3d(3%, -2.5%, 0) scale(1.06)' },
          '66%': { transform: 'translate3d(-2.5%, 2%, 0) scale(1.02)' },
          '100%': { transform: 'translate3d(1.5%, 1.5%, 0) scale(1.08)' },
        },
        'aurora-text': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '300% 50%' },
        },
        'breathe': {
          '0%, 100%': { opacity: '0.55', transform: 'translateX(-50%) scale(1)' },
          '50%': { opacity: '1', transform: 'translateX(-50%) scale(1.12)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 18px -6px rgba(96, 165, 250, 0.6)' },
          '50%': { boxShadow: '0 0 34px -4px rgba(96, 165, 250, 1)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-18px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'blur-in': {
          '0%': { opacity: '0', filter: 'blur(10px)', transform: 'scale(0.97)' },
          '100%': { opacity: '1', filter: 'blur(0)', transform: 'scale(1)' },
        },
        'tilt-in': {
          '0%': { opacity: '0', transform: 'perspective(700px) rotateX(-12deg) translateY(16px)' },
          '100%': { opacity: '1', transform: 'perspective(700px) rotateX(0) translateY(0)' },
        },
        'ripple': {
          '0%': { transform: 'scale(0.6)', opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.5s ease-out both',
        'slide-in-right': 'slide-in-right 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scale-in': 'scale-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        'shimmer': 'shimmer 1.6s linear infinite',
        'float': 'float 4s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 1.4s ease-in-out infinite',
        'wiggle': 'wiggle 0.4s ease-in-out',
        'shake': 'shake 0.5s ease-in-out',
        'pop': 'pop 0.3s ease-out',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'flame-flicker': 'flame-flicker 1.6s ease-in-out infinite',
        'aurora-drift': 'aurora-drift 26s ease-in-out infinite alternate',
        'aurora-text': 'aurora-text 9s linear infinite',
        'breathe': 'breathe 9s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.6s ease-in-out infinite',
        'slide-in-left': 'slide-in-left 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'blur-in': 'blur-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'tilt-in': 'tilt-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        'ripple': 'ripple 1.2s ease-out infinite',
      },
      fontFamily: {
        display: ['"Nunito"', '"Baloo 2"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
