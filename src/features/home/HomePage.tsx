import { Link, useNavigate } from 'react-router-dom'
import { DISCLAIMER_FULL } from '@/constants/disclaimer'
import { useAssessmentDraft } from '@/store/assessmentStore'
import { HospitalIcon } from '@/components/HospitalIcon'
import { AI_ENABLED } from '@/features/ai/analyzeImage'

export function HomePage() {
  const navigate = useNavigate()
  const reset = useAssessmentDraft((state) => state.reset)

  function start() {
    reset()
    navigate('/evaluacion')
  }

  return (
    <div className="mx-auto max-w-prose">
      <h1 className="font-display text-3xl uppercase leading-none tracking-tight text-fg">
        ¿Tu casa es segura
        <br />
        después del sismo?
      </h1>
      <p className="mt-4 text-md text-fg-secondary">
        Responde unas preguntas sencillas sobre los daños que ves. En pocos minutos tendrás una
        orientación de riesgo: <span className="text-risk-green">verde</span>,{' '}
        <span className="text-risk-yellow">amarillo</span> o{' '}
        <span className="text-risk-red">rojo</span>.
      </p>

      <button type="button" className="btn-primary mt-6 w-full" onClick={start}>
        Iniciar evaluación
      </button>

      {/* spec: specs/home-onboarding.md (FR-B) — análisis fotográfico directo (opt-in IA) */}
      {AI_ENABLED && (
        <button
          type="button"
          className="btn-secondary mt-3 w-full"
          onClick={() => navigate('/analisis')}
        >
          <span aria-hidden="true">📷</span> Analizar una foto
        </button>
      )}

      <ol className="mt-8 space-y-3">
        {[
          'Responde el checklist guiado (con dibujos de ejemplo).',
          'Agrega fotos del daño si quieres (opcional).',
          'Recibe el resultado y un reporte para compartir.',
        ].map((line, index) => (
          <li key={line} className="flex gap-3">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-raised font-mono text-sm text-accent">
              {index + 1}
            </span>
            <span className="text-fg-secondary">{line}</span>
          </li>
        ))}
      </ol>

      {/* spec: specs/home-onboarding.md (FR-A) — Recursos con protagonismo: danger + icono hospital */}
      <Link
        to="/recursos"
        className="mt-6 flex items-center gap-3 rounded-lg border border-risk-red bg-surface p-5 hover:bg-hover"
      >
        <HospitalIcon className="h-9 w-9 flex-none text-risk-red" />
        <span className="flex-1">
          <span className="block font-medium text-risk-red">Recursos de emergencia</span>
          <span className="block text-sm text-fg-muted">
            Autoridades, personas desaparecidas y donaciones
          </span>
        </span>
        <span aria-hidden="true" className="text-risk-red">
          →
        </span>
      </Link>

      <div className="card mt-6">
        <div className="meta text-warn">Importante</div>
        <p className="mt-1 text-sm text-fg-secondary">{DISCLAIMER_FULL}</p>
      </div>
    </div>
  )
}
