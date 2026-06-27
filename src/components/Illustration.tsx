import type { IllustrationId } from '@/domain/assessment/types'

/**
 * Ejemplo gráfico que acompaña cada pregunta del checklist.
 * Requisito de accesibilidad: la app debe entenderse sin leer mucho texto.
 * Dibujos de línea simples; lima = referencia, rojo = señal de daño.
 */
const ACCENT = '#D5FF40'
const DANGER = '#F87171'
const MUTED = '#82827C'

const drawings: Record<IllustrationId, JSX.Element> = {
  lean: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <line x1="10" y1="86" x2="110" y2="86" stroke={MUTED} />
      <path d="M40 86 L48 30 L82 36 L78 86" stroke={DANGER} />
      <line x1="40" y1="86" x2="48" y2="30" stroke={DANGER} strokeWidth="4" />
      <path d="M58 20 l6 -8 m-6 8 l-8 -4" stroke={DANGER} />
    </g>
  ),
  gas: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="34" y="40" width="52" height="46" rx="4" stroke={MUTED} />
      <path d="M60 16 C50 28 70 30 60 42" stroke={DANGER} strokeWidth="4" />
      <path d="M48 24 C42 31 53 33 48 41" stroke={DANGER} />
      <path d="M72 26 C67 32 76 34 72 40" stroke={DANGER} />
    </g>
  ),
  'crack-column': (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="48" y="14" width="24" height="78" rx="2" stroke={MUTED} />
      <path d="M60 18 L52 38 L68 54 L54 74 L62 90" stroke={DANGER} strokeWidth="4" />
    </g>
  ),
  'crack-load-wall': (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="20" y="22" width="80" height="64" rx="2" stroke={MUTED} />
      <path d="M30 30 L52 52 L40 60 L66 80" stroke={DANGER} strokeWidth="4" />
      <path d="M90 30 L70 52 L82 60 L60 80" stroke={DANGER} strokeWidth="4" />
    </g>
  ),
  'crack-partition': (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="20" y="22" width="80" height="64" rx="2" stroke={MUTED} />
      <path d="M44 26 L52 46 L46 58 L54 82" stroke={ACCENT} strokeWidth="2.5" />
    </g>
  ),
  falling: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="30" y="40" width="60" height="50" rx="2" stroke={MUTED} />
      <path d="M30 40 H90" stroke={MUTED} />
      <rect x="40" y="24" width="18" height="14" rx="2" stroke={DANGER} transform="rotate(12 49 31)" />
      <path d="M70 26 l4 10 m6 -8 l-3 9" stroke={DANGER} />
    </g>
  ),
  ground: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="34" y="30" width="52" height="40" rx="2" stroke={MUTED} />
      <path d="M10 78 H110" stroke={MUTED} />
      <path d="M48 78 L54 70 L60 80 L66 70 L72 80" stroke={DANGER} strokeWidth="4" />
    </g>
  ),
  none: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="34" y="24" width="52" height="62" rx="3" stroke={MUTED} />
      <line x1="44" y1="40" x2="62" y2="40" stroke={MUTED} />
      <line x1="44" y1="54" x2="62" y2="54" stroke={MUTED} />
    </g>
  ),
}

export function Illustration({ id, className }: { id: IllustrationId; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 100"
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[id]}
    </svg>
  )
}
