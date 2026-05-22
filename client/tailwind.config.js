/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        accent: 'var(--accent)',
        'accent-soft': 'var(--accent-soft)',
        ink: 'var(--ink)',
        'ink-muted': 'var(--ink-muted)',
        'on-accent': 'var(--on-accent)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        brand: '0 4px 24px -4px var(--shadow)',
        'brand-lg': '0 12px 40px -8px var(--shadow)',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s ease-out forwards',
        'splash-rise': 'splashRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'splash-bar': 'splashBar 2.2s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        splashRise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        splashBar: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
    },
  },
  plugins: [],
};
