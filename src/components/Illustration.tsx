import type { IllustrationId } from '@/domain/assessment/types'

/**
 * Ejemplo gráfico que acompaña cada pregunta del checklist.
 * Requisito de accesibilidad: la app debe entenderse sin leer mucho texto.
 * Dibujos de línea: gris = elemento, lima = detalle estructural, rojo = el daño.
 */
const ACCENT = '#D5FF40'
const DANGER = '#F87171'
const MUTED = '#9a9a93'
const FAINT = '#55554f'

/** Etiqueta corta para reforzar QUÉ es el elemento mostrado. */
export const ILLUSTRATION_CAPTION: Partial<Record<IllustrationId, string>> = {
  lean: 'Edificio inclinado vs. derecho',
  gas: 'Fuga de gas o fuego',
  'crack-column': 'Columna de concreto (sostiene el peso)',
  'crack-load-wall': 'Pared de carga, de bloque (gruesa)',
  'crack-partition': 'Pared divisoria (liviana)',
  falling: 'Objetos que pueden caer',
  ground: 'Terreno y base de la casa',
}

const drawings: Record<IllustrationId, JSX.Element> = {
  // Edificio inclinado con línea vertical de referencia (plomada).
  lean: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <line x1="14" y1="88" x2="106" y2="88" stroke={MUTED} />
      <line x1="44" y1="20" x2="44" y2="88" stroke={FAINT} strokeDasharray="4 5" />
      <path d="M44 88 L52 26 L86 32 L80 88 Z" stroke={DANGER} strokeWidth="3.5" />
      <path d="M62 16 l6 -7 m-6 7 l-7 -4" stroke={DANGER} />
    </g>
  ),
  // Hornilla/tubería con llama y símbolo de alerta.
  gas: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="30" y="48" width="46" height="34" rx="4" stroke={MUTED} />
      <line x1="53" y1="48" x2="53" y2="40" stroke={MUTED} />
      <path d="M53 40 C44 30 62 26 53 16 C58 26 66 30 53 40 Z" stroke={DANGER} strokeWidth="3.5" />
      <circle cx="90" cy="34" r="11" stroke={DANGER} />
      <line x1="90" y1="29" x2="90" y2="35" stroke={DANGER} />
      <line x1="90" y1="39" x2="90" y2="39" stroke={DANGER} strokeWidth="4" />
    </g>
  ),
  // Columna esbelta de concreto: estribos horizontales + cabillas (puntos) + grieta diagonal.
  'crack-column': (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="50" y="10" width="20" height="82" rx="1.5" stroke={MUTED} />
      <g stroke={ACCENT} strokeWidth="1.6">
        <line x1="53" y1="24" x2="67" y2="24" />
        <line x1="53" y1="40" x2="67" y2="40" />
        <line x1="53" y1="56" x2="67" y2="56" />
        <line x1="53" y1="72" x2="67" y2="72" />
      </g>
      <g fill={ACCENT} stroke="none">
        <circle cx="55" cy="16" r="1.7" />
        <circle cx="65" cy="16" r="1.7" />
      </g>
      <path d="M60 14 L52 40 L68 58 L54 86" stroke={DANGER} strokeWidth="3.5" />
    </g>
  ),
  // Pared de carga ancha, de bloque: hiladas (running bond) + grieta escalonada.
  'crack-load-wall': (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6">
      <rect x="16" y="24" width="88" height="60" rx="1.5" stroke={MUTED} strokeWidth="3" />
      <g stroke={FAINT} strokeWidth="1.6">
        <line x1="16" y1="39" x2="104" y2="39" />
        <line x1="16" y1="54" x2="104" y2="54" />
        <line x1="16" y1="69" x2="104" y2="69" />
        <line x1="38" y1="24" x2="38" y2="39" />
        <line x1="60" y1="24" x2="60" y2="39" />
        <line x1="82" y1="24" x2="82" y2="39" />
        <line x1="27" y1="39" x2="27" y2="54" />
        <line x1="49" y1="39" x2="49" y2="54" />
        <line x1="71" y1="39" x2="71" y2="54" />
        <line x1="93" y1="39" x2="93" y2="54" />
        <line x1="38" y1="54" x2="38" y2="69" />
        <line x1="60" y1="54" x2="60" y2="69" />
        <line x1="82" y1="54" x2="82" y2="69" />
      </g>
      <path d="M40 26 L40 39 L55 39 L55 54 L71 54 L71 69 L86 69 L86 82" stroke={DANGER} strokeWidth="3.5" />
    </g>
  ),
  // Pared divisoria delgada y liviana, grieta fina.
  'crack-partition': (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4">
      <rect x="40" y="20" width="40" height="66" rx="1.5" stroke={MUTED} strokeWidth="2.6" />
      <path d="M52 22 L58 44 L52 58 L60 84" stroke={DANGER} strokeWidth="2.2" />
    </g>
  ),
  // Edificio con un pedazo de fachada desprendiéndose y cayendo.
  falling: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="26" y="34" width="50" height="52" rx="2" stroke={MUTED} />
      <line x1="26" y1="34" x2="76" y2="34" stroke={MUTED} />
      <rect x="84" y="22" width="16" height="12" rx="1.5" stroke={DANGER} transform="rotate(18 92 28)" />
      <path d="M88 44 l-3 9 m9 -7 l-2 10 m9 -8 l-3 9" stroke={DANGER} strokeWidth="2.2" />
    </g>
  ),
  // Casa con el terreno agrietado/hundido en la base.
  ground: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <path d="M34 64 V34 H86 V64" stroke={MUTED} />
      <path d="M30 34 L60 16 L90 34" stroke={MUTED} />
      <line x1="10" y1="74" x2="110" y2="74" stroke={MUTED} />
      <path d="M40 74 L48 64 L56 78 L66 66 L74 80" stroke={DANGER} strokeWidth="3.5" />
    </g>
  ),
  none: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
      <rect x="36" y="22" width="48" height="64" rx="3" stroke={MUTED} />
      <line x1="46" y1="40" x2="62" y2="40" stroke={FAINT} />
      <line x1="46" y1="54" x2="62" y2="54" stroke={FAINT} />
      <line x1="46" y1="68" x2="62" y2="68" stroke={FAINT} />
    </g>
  ),
}

export function Illustration({ id, className }: { id: IllustrationId; className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} role="img" aria-hidden="true" focusable="false">
      {drawings[id]}
    </svg>
  )
}
