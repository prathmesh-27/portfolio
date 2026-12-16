/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Archivo Black"', 'Impact', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'Actor', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          active: 'var(--color-primary-active)',
          soft: 'var(--color-primary-soft)',
        },
        page: 'var(--color-page)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          muted: 'var(--color-surface-muted)',
        },
        text: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          subtle: 'var(--color-border-subtle)',
        },
        focus: 'var(--color-focus)',
        status: {
          success: 'var(--color-success)',
          'success-soft': 'var(--color-success-soft)',
          'success-strong': 'var(--color-success-strong)',
          warning: 'var(--color-warning)',
          'warning-soft': 'var(--color-warning-soft)',
          'warning-strong': 'var(--color-warning-strong)',
          error: 'var(--color-error)',
          'error-soft': 'var(--color-error-soft)',
          'error-strong': 'var(--color-error-strong)',
        },
        paper: 'var(--color-page)',
        ink: 'var(--color-text)',
        charcoal: 'var(--color-text-muted)',
        vermilion: 'var(--color-primary)',
        crimson: 'var(--color-primary-hover)',
      },
      boxShadow: {
        editorial: '5px 5px 0px var(--color-border)',
        'editorial-sm': '3px 3px 0px var(--color-border)',
        'editorial-red': '5px 5px 0px var(--color-primary)',
      },
    },
  },
  plugins: [],
};
