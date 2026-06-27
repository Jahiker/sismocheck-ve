/**
 * Tailwind mapea los tokens del JKR Design System (definidos como CSS variables
 * en src/styles/tokens.css). Solo tokens (color/tipo/espaciado/radios); los
 * componentes son a medida. Dark-mode-first.
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      // Semánticos JKR
      bg: 'var(--bg)',
      surface: 'var(--bg-surface)',
      raised: 'var(--bg-raised)',
      hover: 'var(--bg-hover)',
      fg: 'var(--fg)',
      'fg-secondary': 'var(--fg-secondary)',
      'fg-muted': 'var(--fg-muted)',
      'fg-subtle': 'var(--fg-subtle)',
      border: 'var(--border)',
      'border-strong': 'var(--border-strong)',
      accent: 'var(--accent)',
      'accent-hover': 'var(--accent-hover)',
      'accent-press': 'var(--accent-press)',
      // Semáforo de riesgo (= tokens semánticos JKR)
      risk: {
        green: 'var(--success)',
        yellow: 'var(--warn)',
        red: 'var(--error)',
      },
      success: 'var(--success)',
      warn: 'var(--warn)',
      error: 'var(--error)',
      info: 'var(--info)',
      // primitivos puntuales
      ink: { 0: 'var(--ink-0)' },
      white: '#ffffff',
      black: '#000000',
    },
    fontFamily: {
      sans: 'var(--font-sans)',
      mono: 'var(--font-mono)',
      serif: 'var(--font-serif)',
      display: 'var(--font-display)',
    },
    borderRadius: {
      none: '0',
      xs: 'var(--r-xs)',
      sm: 'var(--r-sm)',
      md: 'var(--r-md)',
      lg: 'var(--r-lg)',
      xl: 'var(--r-xl)',
      pill: 'var(--r-pill)',
      full: '9999px',
    },
    extend: {
      fontSize: {
        xs: 'var(--fs-xs)',
        sm: 'var(--fs-sm)',
        base: 'var(--fs-base)',
        md: 'var(--fs-md)',
        lg: 'var(--fs-lg)',
        xl: 'var(--fs-xl)',
        '2xl': 'var(--fs-2xl)',
        '3xl': 'var(--fs-3xl)',
        '4xl': 'var(--fs-4xl)',
      },
      spacing: {
        1: 'var(--s-1)',
        2: 'var(--s-2)',
        3: 'var(--s-3)',
        4: 'var(--s-4)',
        5: 'var(--s-5)',
        6: 'var(--s-6)',
        7: 'var(--s-7)',
        8: 'var(--s-8)',
        9: 'var(--s-9)',
        10: 'var(--s-10)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        glow: 'var(--shadow-glow)',
      },
      maxWidth: {
        prose: 'var(--container-prose)',
        narrow: 'var(--container-narrow)',
      },
    },
  },
  plugins: [],
}
