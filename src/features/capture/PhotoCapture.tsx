import { useAssessmentDraft } from '@/store/assessmentStore'
import { PhotoPicker } from './PhotoPicker'

/**
 * Captura de fotos del daño. Ofrece cámara y galería (ver PhotoPicker). Las fotos
 * son evidencia (no se analizan automáticamente) y quedan solo en el dispositivo.
 */
export function PhotoCapture() {
  const photos = useAssessmentDraft((state) => state.photos)
  const addPhoto = useAssessmentDraft((state) => state.addPhoto)
  const removePhoto = useAssessmentDraft((state) => state.removePhoto)

  return (
    <div>
      {/* spec: specs/photo-capture.md (v1.1) — cámara o galería */}
      <PhotoPicker multiple onPick={(files) => files.forEach((file) => addPhoto(file))} />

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
