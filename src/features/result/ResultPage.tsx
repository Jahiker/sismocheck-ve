import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Assessment } from '@/domain/assessment/types'
import { RISK_INFO } from '@/domain/heuristic'
import { getAssessment, getPhotosByAssessment } from '@/services/storage'
import { RiskTrafficLight } from '@/components/RiskTrafficLight'
import { ReportCard } from '@/features/report/ReportCard'
import { downloadReportPdf, shareReportImage } from '@/features/report/generateReport'
import { AI_ENABLED } from '@/features/ai/analyzeImage'
import { AiAnalysisPanel } from '@/features/ai/AiAnalysisPanel'

type LoadState =
  | { status: 'loading' }
  | { status: 'missing' }
  | { status: 'ready'; assessment: Assessment; photoUrls: string[]; firstPhoto: Blob | null }

export function ResultPage() {
  const { assessmentId } = useParams<{ assessmentId: string }>()
  const [state, setState] = useState<LoadState>({ status: 'loading' })
  const [busy, setBusy] = useState<null | 'share' | 'pdf'>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    const createdUrls: string[] = []

    async function load() {
      if (!assessmentId) return
      const assessment = await getAssessment(assessmentId)
      if (!assessment) {
        if (active) setState({ status: 'missing' })
        return
      }
      const photos = await getPhotosByAssessment(assessmentId)
      const photoUrls = photos.map((photo) => {
        const url = URL.createObjectURL(photo.blob)
        createdUrls.push(url)
        return url
      })
      const firstPhoto = photos[0]?.blob ?? null
      if (active) setState({ status: 'ready', assessment, photoUrls, firstPhoto })
    }

    void load()
    return () => {
      active = false
      createdUrls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [assessmentId])

  if (state.status === 'loading') {
    return <p className="py-12 text-center text-fg-muted">Cargando…</p>
  }
  if (state.status === 'missing') {
    return (
      <div className="py-12 text-center">
        <p className="text-fg">No encontramos esa evaluación.</p>
        <Link to="/" className="btn-primary mt-6">
          Hacer una nueva
        </Link>
      </div>
    )
  }

  const { assessment, photoUrls, firstPhoto } = state
  const info = RISK_INFO[assessment.riskLevel]
  const baseName = `sismocheck-${assessment.buildingLabel.replace(/\s+/g, '-').toLowerCase()}`

  async function runShare() {
    if (!cardRef.current) return
    setBusy('share')
    setNotice(null)
    try {
      const outcome = await shareReportImage(cardRef.current, baseName)
      setNotice(outcome === 'shared' ? 'Reporte compartido.' : 'Imagen descargada.')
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
      await downloadReportPdf(cardRef.current, baseName)
      setNotice('PDF descargado.')
    } catch {
      setNotice('No se pudo generar el PDF.')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="mx-auto max-w-prose">
      <div className="flex items-center gap-4">
        <RiskTrafficLight level={assessment.riskLevel} />
        <div>
          <div className="meta">Resultado</div>
          <h1 className="text-2xl font-medium text-fg">{info.title}</h1>
          <p className="text-fg-muted">{info.summary}</p>
        </div>
      </div>

      <div className="mt-6">
        <ReportCard ref={cardRef} assessment={assessment} photoUrls={photoUrls} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={runShare} disabled={busy !== null}>
          {busy === 'share' ? 'Compartiendo…' : 'Compartir reporte'}
        </button>
        <button type="button" className="btn-secondary" onClick={runPdf} disabled={busy !== null}>
          {busy === 'pdf' ? 'Generando…' : 'Descargar PDF'}
        </button>
      </div>
      {notice && (
        <p className="mt-3 text-sm text-fg-muted" role="status">
          {notice}
        </p>
      )}

      {AI_ENABLED && firstPhoto && <AiAnalysisPanel photo={firstPhoto} />}

      <div className="mt-8 flex flex-wrap gap-4 border-t border-border pt-6">
        <Link to="/evaluacion" className="text-accent hover:text-accent-hover">
          Nueva evaluación
        </Link>
        <Link to="/historial" className="text-fg-muted hover:text-fg">
          Ver historial
        </Link>
      </div>
    </div>
  )
}
