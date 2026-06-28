import { useRef, type ChangeEvent } from 'react'

// spec: specs/photo-capture.md (v1.1) — cámara o galería en toda captura de foto

/**
 * Dos vías de captura reutilizables: **cámara** (input con `capture="environment"`,
 * abre la cámara trasera en móvil) y **galería** (input sin `capture`, deja elegir
 * un archivo existente). Llama a `onPick` con los archivos seleccionados.
 */
export function PhotoPicker({
  onPick,
  multiple = false,
}: {
  onPick: (files: File[]) => void
  multiple?: boolean
}) {
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = event.target.files
    if (selectedFiles && selectedFiles.length > 0) {
      onPick(Array.from(selectedFiles))
    }
    event.target.value = ''
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        multiple={multiple}
        onChange={handleChange}
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleChange}
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      />

      <button
        type="button"
        className="btn-secondary"
        onClick={() => cameraInputRef.current?.click()}
      >
        <span aria-hidden="true">📷</span> Tomar foto
      </button>
      <button
        type="button"
        className="btn-secondary"
        onClick={() => galleryInputRef.current?.click()}
      >
        <span aria-hidden="true">🖼️</span> Subir de galería
      </button>
    </div>
  )
}
