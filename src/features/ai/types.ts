/** Severidad aparente sugerida por la IA (segunda señal, no determinante). */
export type AiSeverity = 'ninguna' | 'leve' | 'moderada' | 'grave'

export interface AiVerdict {
  observaciones: string
  patrones: string[]
  severidadSugerida: AiSeverity
  confianza: 'baja' | 'media' | 'alta'
  advertencia: string
}
