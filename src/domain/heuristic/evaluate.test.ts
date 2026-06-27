import { describe, it, expect } from 'vitest'
import { evaluate, severityToRisk } from './evaluate'
import { RECOMMENDATIONS } from './recommendations'
import type { ChecklistAnswer, Severity } from '../assessment/types'

function answer(severity: Severity, scored = true, id = 'q'): ChecklistAnswer {
  return { questionId: id, optionId: `opt-${severity}`, severity, scored }
}

describe('severityToRisk', () => {
  it('mapea 0 y 1 a verde', () => {
    expect(severityToRisk(0)).toBe('green')
    expect(severityToRisk(1)).toBe('green')
  })
  it('mapea 2 a amarillo', () => {
    expect(severityToRisk(2)).toBe('yellow')
  })
  it('mapea 3 a rojo', () => {
    expect(severityToRisk(3)).toBe('red')
  })
})

describe('evaluate — regla conservadora (la severidad máxima domina)', () => {
  it('sin respuestas => verde, severidad 0', () => {
    const result = evaluate([])
    expect(result.riskLevel).toBe('green')
    expect(result.maxSeverity).toBe(0)
  })

  it('todas leves (1) => verde', () => {
    const result = evaluate([answer(0), answer(1), answer(1)])
    expect(result.riskLevel).toBe('green')
    expect(result.maxSeverity).toBe(1)
  })

  it('una moderada (2) entre leves => amarillo', () => {
    const result = evaluate([answer(0), answer(1), answer(2), answer(1)])
    expect(result.riskLevel).toBe('yellow')
    expect(result.maxSeverity).toBe(2)
  })

  it('una sola grave (3) entre benignas => rojo (no se promedia)', () => {
    const result = evaluate([answer(0), answer(0), answer(1), answer(3)])
    expect(result.riskLevel).toBe('red')
    expect(result.maxSeverity).toBe(3)
  })

  it('la grave domina aunque haya muchas moderadas', () => {
    const result = evaluate([answer(2), answer(2), answer(2), answer(3)])
    expect(result.riskLevel).toBe('red')
  })

  it('ignora respuestas no puntuables (contexto) aunque tuvieran severidad', () => {
    const result = evaluate([answer(0), answer(3, false)])
    expect(result.riskLevel).toBe('green')
    expect(result.maxSeverity).toBe(0)
  })

  it('adjunta las recomendaciones del nivel resultante', () => {
    expect(evaluate([answer(3)]).recommendations).toEqual(RECOMMENDATIONS.red)
    expect(evaluate([answer(2)]).recommendations).toEqual(RECOMMENDATIONS.yellow)
    expect(evaluate([answer(1)]).recommendations).toEqual(RECOMMENDATIONS.green)
  })
})
