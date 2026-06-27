import { forwardRef } from 'react'
import type { Assessment } from '@/domain/assessment/types'
import { RISK_INFO, RECOMMENDATIONS } from '@/domain/heuristic'
import { DISCLAIMER_FULL } from '@/constants/disclaimer'

const RISK_HEX: Record<Assessment['riskLevel'], string> = {
  green: '#4ade80',
  yellow: '#facc15',
  red: '#f87171',
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString('es-VE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

/**
 * Tarjeta del resultado. Se muestra en pantalla y se captura como imagen para
 * el reporte compartible. Usa colores en hex (no variables CSS) para que
 * html-to-image los rasterice correctamente.
 */
export const ReportCard = forwardRef<
  HTMLDivElement,
  { assessment: Assessment; photoUrls?: string[] }
>(function ReportCard({ assessment, photoUrls = [] }, ref) {
  const info = RISK_INFO[assessment.riskLevel]
  const color = RISK_HEX[assessment.riskLevel]

  return (
    <div
      ref={ref}
      style={{ background: '#0A0A0B', color: '#FAFAF7' }}
      className="rounded-lg border border-border p-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-base uppercase tracking-tight" style={{ color }}>
          SismoCheck VE
        </span>
        <span className="font-mono text-xs" style={{ color: '#B5B5AE' }}>
          {formatDate(assessment.createdAt)}
        </span>
      </div>

      <div
        className="mt-4 rounded-md p-4"
        style={{ background: 'rgba(255,255,255,0.04)', borderLeft: `4px solid ${color}` }}
      >
        <div className="text-xs uppercase tracking-wide" style={{ color: '#B5B5AE' }}>
          Nivel de riesgo
        </div>
        <div className="mt-1 text-2xl font-medium" style={{ color }}>
          {info.label} — {info.title}
        </div>
        <p className="mt-1 text-sm" style={{ color: '#E8E8E3' }}>
          {info.summary}
        </p>
      </div>

      <div className="mt-4">
        <div className="text-xs uppercase tracking-wide" style={{ color: '#B5B5AE' }}>
          Edificación
        </div>
        <div className="text-fg">{assessment.buildingLabel}</div>
        {assessment.address && (
          <div className="text-sm" style={{ color: '#B5B5AE' }}>
            {assessment.address}
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="text-xs uppercase tracking-wide" style={{ color: '#B5B5AE' }}>
          Recomendaciones
        </div>
        <ul className="mt-1 space-y-1 text-sm" style={{ color: '#E8E8E3' }}>
          {RECOMMENDATIONS[assessment.riskLevel].map((line) => (
            <li key={line} className="flex gap-2">
              <span style={{ color }}>•</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {photoUrls.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {photoUrls.slice(0, 6).map((url, index) => (
            <img
              key={index}
              src={url}
              alt=""
              className="h-20 w-full rounded-sm object-cover"
              style={{ border: '1px solid #2A2A30' }}
            />
          ))}
        </div>
      )}

      <p className="mt-5 text-xs" style={{ color: '#82827C' }}>
        ⚠️ {DISCLAIMER_FULL}
      </p>
    </div>
  )
})
