import type { RiskLevel } from '../assessment/types'

/** Recomendaciones de acción por nivel. Síntesis ATC-20 + FUNVISIS (no reingresar). */
export const RECOMMENDATIONS: Record<RiskLevel, string[]> = {
  green: [
    'Los daños parecen ser superficiales (estéticos).',
    'Puedes permanecer, pero mantente atento a cambios.',
    'Si ocurren réplicas, vuelve a evaluar antes de confiarte.',
    'Repara las grietas menores cuando te sea posible.',
  ],
  yellow: [
    'Hay señales que requieren la revisión de un profesional.',
    'Limita el uso del inmueble y evita las áreas dañadas.',
    'Gestiona la inspección de un ingeniero antes de volver al uso normal.',
    'Ten lista una ruta de salida y un plan ante réplicas.',
  ],
  red: [
    'No permanezcas dentro: evacúa de inmediato.',
    'Una vez afuera, NO reingreses por ningún motivo.',
    'Contacta a Protección Civil, Bomberos o un ingeniero.',
    'Aléjate de muros, balcones y elementos que puedan caer.',
  ],
}

export interface RiskInfo {
  label: string
  title: string
  summary: string
}

/** Metadatos de presentación del semáforo (el color se resuelve con tokens risk-*). */
export const RISK_INFO: Record<RiskLevel, RiskInfo> = {
  green: {
    label: 'Verde',
    title: 'Aparentemente seguro',
    summary: 'No se detectaron señales graves. Mantente alerta ante réplicas.',
  },
  yellow: {
    label: 'Amarillo',
    title: 'Precaución — uso restringido',
    summary: 'Hay daños que requieren revisión profesional antes del uso pleno.',
  },
  red: {
    label: 'Rojo',
    title: 'Inseguro — evacúa',
    summary: 'Se detectaron señales de riesgo serio. No permanezcas dentro.',
  },
}
