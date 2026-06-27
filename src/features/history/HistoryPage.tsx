import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Assessment } from '@/domain/assessment/types'
import { RISK_INFO } from '@/domain/heuristic'
import { deleteAssessment, getAllAssessments } from '@/services/storage'

const RISK_DOT: Record<Assessment['riskLevel'], string> = {
  green: 'bg-risk-green',
  yellow: 'bg-risk-yellow',
  red: 'bg-risk-red',
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString('es-VE', { dateStyle: 'medium', timeStyle: 'short' })
}

export function HistoryPage() {
  const [assessments, setAssessments] = useState<Assessment[] | null>(null)

  useEffect(() => {
    void getAllAssessments().then(setAssessments)
  }, [])

  async function remove(id: string) {
    await deleteAssessment(id)
    setAssessments((current) => current?.filter((item) => item.id !== id) ?? null)
  }

  if (assessments === null) {
    return <p className="py-12 text-center text-fg-muted">Cargando…</p>
  }

  return (
    <div className="mx-auto max-w-prose">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium text-fg">Historial</h1>
        <Link to="/evaluacion" className="text-accent hover:text-accent-hover">
          Nueva
        </Link>
      </div>

      {assessments.length === 0 ? (
        <div className="card mt-6 text-center text-fg-muted">
          <p>Aún no has hecho evaluaciones.</p>
          <Link to="/evaluacion" className="btn-primary mt-4">
            Hacer la primera
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {assessments.map((assessment) => (
            <li key={assessment.id} className="card flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`h-3 w-3 flex-none rounded-full ${RISK_DOT[assessment.riskLevel]}`}
              />
              <Link to={`/resultado/${assessment.id}`} className="min-w-0 flex-1">
                <div className="truncate text-fg">{assessment.buildingLabel}</div>
                <div className="text-sm text-fg-muted">
                  {RISK_INFO[assessment.riskLevel].label} · {formatDate(assessment.createdAt)}
                </div>
              </Link>
              <button
                type="button"
                onClick={() => remove(assessment.id)}
                aria-label={`Borrar evaluación ${assessment.buildingLabel}`}
                className="btn-ghost px-3 text-sm"
              >
                Borrar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
