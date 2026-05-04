/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-bg)',
        card: 'var(--color-card)',
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        textMain: 'var(--color-text-main)',
        textMuted: 'var(--color-text-muted)',
        border: 'var(--color-border)',
        sidebarBg: 'var(--color-sidebar-bg)'
      }
    },
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
    }
  },
  plugins: [],
}
