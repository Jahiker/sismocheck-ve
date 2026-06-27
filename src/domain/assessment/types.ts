/** Semáforo de riesgo. Mapea a los tokens semánticos JKR (success/warn/error). */
export type RiskLevel = 'green' | 'yellow' | 'red'

/** Severidad de una respuesta. 0 Ninguno · 1 Leve · 2 Moderado · 3 Grave. */
export type Severity = 0 | 1 | 2 | 3

/** Identificador de la ilustración asociada a una pregunta (ejemplo gráfico). */
export type IllustrationId =
  | 'lean'
  | 'gas'
  | 'crack-column'
  | 'crack-load-wall'
  | 'crack-partition'
  | 'falling'
  | 'ground'
  | 'none'

export interface ChecklistOption {
  id: string
  label: string
  severity: Severity
  /** Pista accesible: referencia visual tangible (tarjeta, moneda, lápiz...). */
  hint?: string
}

export interface ChecklistQuestion {
  id: string
  prompt: string
  /** Texto de ayuda en lenguaje accesible. */
  help?: string
  /** Ejemplo gráfico que se muestra junto a la pregunta. */
  illustrationId: IllustrationId
  options: ChecklistOption[]
}

export interface ChecklistSection {
  id: string
  title: string
  /** Si false, las respuestas no puntúan (p.ej. contexto). */
  scored: boolean
  questions: ChecklistQuestion[]
}

export type Checklist = ChecklistSection[]

/** Respuesta del usuario a una pregunta concreta. */
export interface ChecklistAnswer {
  questionId: string
  optionId: string
  severity: Severity
  scored: boolean
}

export interface EvaluationResult {
  riskLevel: RiskLevel
  /** Severidad máxima encontrada entre respuestas que puntúan. */
  maxSeverity: Severity
  recommendations: string[]
}

/** Foto de evidencia (referencia; el blob vive en IndexedDB). */
export interface PhotoRef {
  id: string
  caption?: string
}

/** Evaluación completa persistida. */
export interface Assessment {
  id: string
  createdAt: number
  buildingLabel: string
  address?: string
  answers: ChecklistAnswer[]
  photoIds: string[]
  riskLevel: RiskLevel
  maxSeverity: Severity
  methodologyVersion: string
}
