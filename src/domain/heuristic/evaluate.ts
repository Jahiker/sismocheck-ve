import type { ChecklistAnswer, EvaluationResult, RiskLevel, Severity } from '../assessment/types'
import { RECOMMENDATIONS } from './recommendations'

/**
 * Traduce la severidad máxima a semáforo. Regla conservadora respaldada por
 * ATC-20 ("severe endangering overall → Unsafe") y ANIH Boletín 61 ("riesgo más
 * desfavorable domina"). Ante la duda, escala el riesgo.
 */
export function severityToRisk(maxSeverity: Severity): RiskLevel {
  if (maxSeverity >= 3) return 'red'
  if (maxSeverity === 2) return 'yellow'
  return 'green'
}

/**
 * Evalúa el conjunto de respuestas. Solo cuentan las respuestas que puntúan
 * (las de contexto se ignoran). La severidad máxima domina el resultado.
 */
export function evaluate(answers: ChecklistAnswer[]): EvaluationResult {
  const scored = answers.filter((answer) => answer.scored)
  const maxSeverity = scored.reduce<Severity>(
    (max, answer) => (answer.severity > max ? answer.severity : max),
    0,
  )
  const riskLevel = severityToRisk(maxSeverity)
  return {
    riskLevel,
    maxSeverity,
    recommendations: RECOMMENDATIONS[riskLevel],
  }
}
