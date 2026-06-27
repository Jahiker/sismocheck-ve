import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ALL_QUESTIONS, METHODOLOGY_VERSION } from '@/domain/assessment/checklist'
import type { Assessment, ChecklistAnswer } from '@/domain/assessment/types'
import { evaluate } from '@/domain/heuristic'
import { saveAssessment, savePhoto } from '@/services/storage'
import { useAssessmentDraft } from '@/store/assessmentStore'
import { createId } from '@/lib/id'
import { Illustration } from '@/components/Illustration'
import { PhotoCapture } from '@/features/capture/PhotoCapture'

const TOTAL_STEPS = ALL_QUESTIONS.length + 2 // info + preguntas + fotos

export function ChecklistPage() {
  const navigate = useNavigate()
  const draft = useAssessmentDraft()
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const questionIndex = step - 1
  const currentQuestion = ALL_QUESTIONS[questionIndex]
  const isInfoStep = step === 0
  const isPhotoStep = step === TOTAL_STEPS - 1

  const canAdvance = useMemo(() => {
    if (isInfoStep) return draft.buildingLabel.trim().length > 0
    if (currentQuestion) return Boolean(draft.answers[currentQuestion.id])
    return true
  }, [isInfoStep, currentQuestion, draft.buildingLabel, draft.answers])

  function goNext() {
    if (step < TOTAL_STEPS - 1) setStep((value) => value + 1)
  }
  function goBack() {
    if (step > 0) setStep((value) => value - 1)
    else navigate('/')
  }

  async function finish() {
    setSubmitting(true)
    try {
      const answers = ALL_QUESTIONS.map((question) => draft.answers[question.id]).filter(
        (answer): answer is ChecklistAnswer => Boolean(answer),
      )
      const result = evaluate(answers)
      const id = createId()

      const photoIds: string[] = []
      for (const photo of draft.photos) {
        photoIds.push(await savePhoto(id, photo.blob))
      }

      const assessment: Assessment = {
        id,
        createdAt: Date.now(),
        buildingLabel: draft.buildingLabel.trim() || 'Sin nombre',
        address: draft.address.trim() || undefined,
        answers,
        photoIds,
        riskLevel: result.riskLevel,
        maxSeverity: result.maxSeverity,
        methodologyVersion: METHODOLOGY_VERSION,
      }
      await saveAssessment(assessment)
      draft.reset()
      navigate(`/resultado/${id}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-prose">
      <ProgressBar step={step} total={TOTAL_STEPS} />

      {isInfoStep && <InfoStep />}

      {currentQuestion && (
        <QuestionStep
          key={currentQuestion.id}
          questionId={currentQuestion.id}
          prompt={currentQuestion.prompt}
          help={currentQuestion.help}
        />
      )}

      {isPhotoStep && (
        <section>
          <h2 className="text-xl font-medium text-fg">Fotos del daño (opcional)</h2>
          <p className="mt-1 text-fg-muted">
            Agrega fotos como evidencia. Quedan solo en tu dispositivo.
          </p>
          <div className="mt-4">
            <PhotoCapture />
          </div>
        </section>
      )}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button type="button" className="btn-ghost" onClick={goBack} disabled={submitting}>
          ← Atrás
        </button>

        {isPhotoStep ? (
          <button type="button" className="btn-primary" onClick={finish} disabled={submitting}>
            {submitting ? 'Calculando…' : 'Ver resultado'}
          </button>
        ) : (
          <button type="button" className="btn-primary" onClick={goNext} disabled={!canAdvance}>
            Siguiente →
          </button>
        )}
      </div>
    </div>
  )
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round(((step + 1) / total) * 100)
  return (
    <div className="mb-6">
      <div className="mb-2 flex justify-between meta">
        <span>
          Paso {step + 1} de {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-pill bg-raised">
        <div
          className="h-full rounded-pill bg-accent transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function InfoStep() {
  const buildingLabel = useAssessmentDraft((state) => state.buildingLabel)
  const address = useAssessmentDraft((state) => state.address)
  const setBuildingLabel = useAssessmentDraft((state) => state.setBuildingLabel)
  const setAddress = useAssessmentDraft((state) => state.setAddress)

  return (
    <section>
      <h2 className="text-xl font-medium text-fg">¿Qué vas a evaluar?</h2>
      <p className="mt-1 text-fg-muted">
        Ponle un nombre para reconocerla luego (ej. &quot;Mi casa&quot; o &quot;Casa de mamá&quot;).
      </p>
      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="meta">Nombre de la edificación *</span>
          <input
            type="text"
            value={buildingLabel}
            onChange={(event) => setBuildingLabel(event.target.value)}
            placeholder="Mi casa"
            className="mt-1 w-full rounded-md border border-border bg-surface px-4 py-3 text-fg outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="meta">Dirección (opcional)</span>
          <input
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Sector, calle, referencia…"
            className="mt-1 w-full rounded-md border border-border bg-surface px-4 py-3 text-fg outline-none focus:border-accent"
          />
        </label>
      </div>
    </section>
  )
}

function QuestionStep({
  questionId,
  prompt,
  help,
}: {
  questionId: string
  prompt: string
  help?: string
}) {
  const question = ALL_QUESTIONS.find((candidate) => candidate.id === questionId)
  const selectedOptionId = useAssessmentDraft((state) => state.answers[questionId]?.optionId)
  const setAnswer = useAssessmentDraft((state) => state.setAnswer)

  if (!question) return null

  return (
    <section>
      <Illustration id={question.illustrationId} className="mx-auto mb-4 h-28 w-40" />
      <h2 className="text-xl font-medium text-fg">{prompt}</h2>
      {help && <p className="mt-1 text-fg-muted">{help}</p>}

      <div className="mt-5 space-y-3" role="radiogroup" aria-label={prompt}>
        {question.options.map((option) => {
          const selected = option.id === selectedOptionId
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setAnswer(questionId, option.id)}
              className={`flex w-full items-start gap-3 rounded-md border p-4 text-left transition-colors ${
                selected
                  ? 'border-accent bg-accent-soft'
                  : 'border-border bg-surface hover:bg-hover'
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 ${
                  selected ? 'border-accent' : 'border-border-strong'
                }`}
              >
                {selected && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
              </span>
              <span>
                <span className="block text-fg">{option.label}</span>
                {option.hint && (
                  <span className="mt-0.5 block text-sm text-fg-muted">{option.hint}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
