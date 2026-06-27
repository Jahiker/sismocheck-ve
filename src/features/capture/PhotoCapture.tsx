import { useRef, type ChangeEvent } from 'react'
import { useAssessmentDraft } from '@/store/assessmentStore'

/**
 * Captura de fotos del daño. Usa input file con `capture="environment"`:
 * abre la cámara trasera en móvil con máxima compatibilidad. Las fotos son
 * evidencia (no se analizan automáticamente) y quedan solo en el dispositivo.
 */
export function PhotoCapture() {
  const photos = useAssessmentDraft((state) => state.photos)
  const addPhoto = useAssessmentDraft((state) => state.addPhoto)
  const removePhoto = useAssessmentDraft((state) => state.removePhoto)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = event.target.files
    if (files) {
      Array.from(files).forEach((file) => addPhoto(file))
    }
    event.target.value = ''
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        multiple
        onChange={handleFiles}
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      />

      <button type="button" className="btn-secondary w-full" onClick={() => inputRef.current?.click()}>
        <span aria-hidden="true">📷</span> Tomar o elegir foto
      </button>

      {photos.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {photos.map((photo) => (
            <li key={photo.localId} className="relative">
              <img
                src={photo.url}
                alt="Foto del daño"
                className="h-24 w-full rounded-md border border-border object-cover"
              />
              <button
                type="button"
                onClick={() => removePhoto(photo.localId)}
                aria-label="Quitar foto"
                className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-ink-0 text-fg"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
