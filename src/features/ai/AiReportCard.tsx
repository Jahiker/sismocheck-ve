import { forwardRef } from 'react'
import type { AiSeverity, AiVerdict } from './types'
import { DISCLAIMER_FULL } from '@/constants/disclaimer'

// spec: specs/ai-vision-assist.md (FR-9) — tarjeta compartible del análisis fotográfico.
// Reutiliza shareReportImage/downloadReportPdf (specs/report-share.md). Usa colores en
// hex (no variables CSS) para que html-to-image los rasterice correctamente.

const SEVERITY_LABEL: Record<AiSeverity, string> = {
  ninguna: 'Sin daño aparente',
  leve: 'Leve',
  moderada: 'Moderada',
  grave: 'Grave',
}

const SEVERITY_HEX: Record<AiSeverity, string> = {
  ninguna: '#4ade80',
  leve: '#4ade80',
  moderada: '#facc15',
  grave: '#f87171',
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString('es-VE', { dateStyle: 'medium', timeStyle: 'short' })
}

export const AiReportCard = forwardRef<
  HTMLDivElement,
  { verdict: AiVerdict; photoUrl: string; createdAt: number }
>(function AiReportCard({ verdict, photoUrl, createdAt }, ref) {
  const color = SEVERITY_HEX[verdict.severidadSugerida]

  return (
    <div
      ref={ref}
      style={{ background: '#0A0A0B', color: '#FAFAF7', width: 560 }}
      className="rounded-lg border border-border p-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-base uppercase tracking-tight" style={{ color }}>
          SismoCheck VE
        </span>
        <span className="font-mono text-xs" style={{ color: '#B5B5AE' }}>
          {formatDate(createdAt)}
        </span>
      </div>

      <div className="mt-1 text-xs uppercase tracking-wide" style={{ color: '#B5B5AE' }}>
        Análisis de foto con IA (segunda señal preliminar)
      </div>

      <img
        src={photoUrl}
        alt="Foto analizada"
        className="mt-4 max-h-72 w-full rounded-md object-contain"
        style={{ border: '1px solid #2A2A30', background: 'rgba(255,255,255,0.04)' }}
      />

      <div
        className="mt-4 rounded-md p-4"
        style={{ background: 'rgba(255,255,255,0.04)', borderLeft: `4px solid ${color}` }}
      >
        <div className="text-xs uppercase tracking-wide" style={{ color: '#B5B5AE' }}>
          Severidad aparente
        </div>
        <div className="mt-1 text-2xl font-medium" style={{ color }}>
          {SEVERITY_LABEL[verdict.severidadSugerida]}
          <span className="ml-2 text-sm" style={{ color: '#B5B5AE' }}>
            (confianza {verdict.confianza})
          </span>
        </div>
        <p className="mt-2 text-sm" style={{ color: '#E8E8E3' }}>
          {verdict.observaciones}
        </p>
      </div>

      {verdict.patrones.length > 0 && (
        <div className="mt-4">
          <div className="text-xs uppercase tracking-wide" style={{ color: '#B5B5AE' }}>
            Patrones detectados
          </div>
          <ul className="mt-1 space-y-1 text-sm" style={{ color: '#E8E8E3' }}>
            {verdict.patrones.map((pattern) => (
              <li key={pattern} className="flex gap-2">
                <span style={{ color }}>•</span>
                <span>{pattern}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-5 text-xs" style={{ color: '#82827C' }}>
        ⚠️ {verdict.advertencia} {DISCLAIMER_FULL}
      </p>
    </div>
  )
})
