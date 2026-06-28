import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PhotoPicker } from '@/features/capture/PhotoPicker'
import { useAssessmentDraft } from '@/store/assessmentStore'
import { downloadReportPdf, shareReportImage } from '@/features/report/generateReport'
import { AiAnalysisPanel } from './AiAnalysisPanel'
import { AiReportCard } from './AiReportCard'
import { AI_ENABLED } from './analyzeImage'
import type { AiVerdict } from './types'

// spec: specs/ai-vision-assist.md (FR-8, FR-9) — análisis fotográfico directo desde Home,
// con opción de compartir el resultado (imagen vía Web Share / PDF), reutilizando
// analyzePhoto (AiAnalysisPanel) y shareReportImage/downloadReportPdf (report-share).

/** Flujo directo: tomar/subir una foto, obtener la segunda señal de IA y compartirla. */
export function PhotoAnalysisPage() {
  const navigate = useNavigate()
  const resetDraft = useAssessmentDraft((state) => state.reset)
  const [photo, setPhoto] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [verdict, setVerdict] = useState<AiVerdict | null>(null)
  const [analyzedAt, setAnalyzedAt] = useState<number>(0)
  const [busy, setBusy] = useState<null | 'share' | 'pdf'>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  // Si la IA no está habilitada, esta vista no aplica: volver al inicio.
  useEffect(() => {
    if (!AI_ENABLED) navigate('/', { replace: true })
  }, [navigate])

  // Previsualización con limpieza del object URL; al cambiar de foto se descarta el veredicto previo.
  useEffect(() => {
    setVerdict(null)
    setNotice(null)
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

  async function runShare() {
    if (!cardRef.current) return
    setBusy('share')
    setNotice(null)
    try {
      const outcome = await shareReportImage(cardRef.current, 'sismocheck-analisis-foto')
      setNotice(outcome === 'shared' ? 'Resultado compartido.' : 'Imagen descargada.')
    } catch {
      setNotice('No se pudo compartir. Intenta descargar el PDF.')
    } finally {
      setBusy(null)
    }
  }

  async function runPdf() {
    if (!cardRef.current) return
    setBusy('pdf')
    setNotice(null)
    try {
      await downloadReportPdf(cardRef.current, 'sismocheck-analisis-foto')
      setNotice('PDF descargado.')
    } catch {
      setNotice('No se pudo generar el PDF.')
    } finally {
      setBusy(null)
    }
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
      {photo && previewUrl && (
        <AiAnalysisPanel
          key={previewUrl}
          photo={photo}
          onResult={(result) => {
            setVerdict(result)
            setAnalyzedAt(Date.now())
          }}
        />
      )}

      {verdict && (
        <>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="btn-primary"
              onClick={runShare}
              disabled={busy !== null}
            >
              {busy === 'share' ? 'Compartiendo…' : 'Compartir resultado'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={runPdf}
              disabled={busy !== null}
            >
              {busy === 'pdf' ? 'Generando…' : 'Descargar PDF'}
            </button>
          </div>
          {notice && (
            <p className="mt-3 text-sm text-fg-muted" role="status">
              {notice}
            </p>
          )}
        </>
      )}

      <button type="button" className="btn-ghost mt-6 w-full" onClick={startFullAssessment}>
        Mejor hacer la evaluación completa
      </button>

      {/* Tarjeta compartible (fuera de pantalla): es el nodo que se captura para imagen/PDF. */}
      {verdict && previewUrl && (
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: 0 }}>
          <AiReportCard ref={cardRef} verdict={verdict} photoUrl={previewUrl} createdAt={analyzedAt} />
        </div>
      )}
    </div>
  )
}
