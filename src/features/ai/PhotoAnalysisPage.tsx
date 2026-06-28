import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PhotoPicker } from '@/features/capture/PhotoPicker'
import { useAssessmentDraft } from '@/store/assessmentStore'
import { AiAnalysisPanel } from './AiAnalysisPanel'
import { AI_ENABLED } from './analyzeImage'

// spec: specs/ai-vision-assist.md (FR-8) — análisis fotográfico directo desde Home,
// sin pasar por el checklist completo. Reutiliza analyzePhoto vía AiAnalysisPanel.

/** Flujo directo: tomar/subir una foto y obtener la segunda señal de IA al instante. */
export function PhotoAnalysisPage() {
  const navigate = useNavigate()
  const resetDraft = useAssessmentDraft((state) => state.reset)
  const [photo, setPhoto] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  // Si la IA no está habilitada, esta vista no aplica: volver al inicio.
  useEffect(() => {
    if (!AI_ENABLED) navigate('/', { replace: true })
  }, [navigate])

  // Previsualización con limpieza del object URL.
  useEffect(() => {
    if (!photo) {
      setPreviewUrl(null)
      return
    }
    const objectUrl = URL.createObjectURL(photo)
    setPreviewUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [photo])

  function startFullAssessment() {
    resetDraft()
    navigate('/evaluacion')
  }

  return (
    <div className="mx-auto max-w-prose">
      <h1 className="font-display text-2xl uppercase leading-none tracking-tight text-fg">
        Analizar una foto
      </h1>
      <p className="mt-3 text-sm text-fg-secondary">
        Toma o sube una foto del daño para una segunda señal preliminar con IA. No sustituye la
        evaluación completa: para el riesgo estructural, responde el checklist.
      </p>

      <div className="mt-6">
        <PhotoPicker onPick={(files) => setPhoto(files[0] ?? null)} />
      </div>

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Foto a analizar"
          className="mt-4 max-h-72 w-full rounded-md border border-border object-contain"
        />
      )}

      {/* key por foto: reinicia el estado del panel al elegir una nueva imagen. */}
      {photo && previewUrl && <AiAnalysisPanel key={previewUrl} photo={photo} />}

      <button type="button" className="btn-ghost mt-6 w-full" onClick={startFullAssessment}>
        Mejor hacer la evaluación completa
      </button>
    </div>
  )
}
