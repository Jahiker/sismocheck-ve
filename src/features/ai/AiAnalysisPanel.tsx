import { useState } from 'react'
import type { AiSeverity, AiVerdict } from './types'
import { analyzePhoto } from './analyzeImage'

const SEVERITY_LABEL: Record<AiSeverity, string> = {
  ninguna: 'Sin daño aparente',
  leve: 'Leve',
  moderada: 'Moderada',
  grave: 'Grave',
}

const SEVERITY_CLASS: Record<AiSeverity, string> = {
  ninguna: 'text-risk-green',
  leve: 'text-risk-green',
  moderada: 'text-risk-yellow',
  grave: 'text-risk-red',
}

/**
 * Panel opcional (opt-in) de "segunda señal" con IA sobre la primera foto.
 * Solo se renderiza si la IA está habilitada (VITE_AI_API_URL). El usuario
 * decide cuándo usarlo, de modo que el gasto solo ocurre bajo demanda.
 */
export function AiAnalysisPanel({
  photo,
  onResult,
}: {
  photo: Blob
  /** Se invoca al obtener un veredicto, p. ej. para construir un reporte compartible. */
  onResult?: (verdict: AiVerdict) => void
}) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [verdict, setVerdict] = useState<AiVerdict | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function run() {
    setState('loading')
    setError(null)
    try {
      const result = await analyzePhoto(photo)
      setVerdict(result)
      setState('done')
      onResult?.(result)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Error desconocido.')
      setState('error')
    }
  }

  return (
    <div className="card mt-6">
      <div className="meta">Análisis con IA (opcional)</div>
      <p className="mt-1 text-sm text-fg-muted">
        Una segunda opinión preliminar sobre la foto. Requiere conexión. No determina el
        resultado: el riesgo lo define el checklist.
      </p>

      {state !== 'done' && (
        <button
          type="button"
          className="btn-secondary mt-4"
          onClick={run}
          disabled={state === 'loading'}
        >
          {state === 'loading' ? 'Analizando…' : 'Analizar la foto con IA'}
        </button>
      )}

      {state === 'error' && (
        <p className="mt-3 text-sm text-risk-red" role="alert">
          {error}
        </p>
      )}

      {state === 'done' && verdict && (
        <div className="mt-4 space-y-3">
          <div>
            <span className="meta">Severidad aparente</span>
            <div className={`text-lg font-medium ${SEVERITY_CLASS[verdict.severidadSugerida]}`}>
              {SEVERITY_LABEL[verdict.severidadSugerida]}
              <span className="ml-2 text-sm text-fg-muted">(confianza {verdict.confianza})</span>
            </div>
          </div>

          <p className="text-sm text-fg-secondary">{verdict.observaciones}</p>

          {verdict.patrones.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {verdict.patrones.map((pattern) => (
                <li
                  key={pattern}
                  className="rounded-pill border border-border bg-raised px-3 py-1 text-xs text-fg-secondary"
                >
                  {pattern}
                </li>
              ))}
            </ul>
          )}

          <p className="text-xs text-fg-subtle">⚠️ {verdict.advertencia}</p>
        </div>
      )}
    </div>
  )
}
