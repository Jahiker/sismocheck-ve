import type { AiVerdict } from './types'
import { resizeImageToBase64 } from './resizeImage'

/**
 * URL del backend serverless (Netlify Function). Si no está configurada, la
 * función de IA queda DESHABILITADA — el MVP sigue 100% offline y sin costo.
 * Se inyecta en build vía VITE_AI_API_URL.
 */
const API_URL = import.meta.env.VITE_AI_API_URL?.trim()

export const AI_ENABLED = Boolean(API_URL)

/** Envía la foto (redimensionada) al proxy y devuelve la segunda señal de la IA. */
export async function analyzePhoto(blob: Blob): Promise<AiVerdict> {
  if (!API_URL) throw new Error('El análisis con IA no está configurado.')

  const { base64, mediaType } = await resizeImageToBase64(blob)

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ imageBase64: base64, mediaType }),
  })

  // Leemos el cuerpo primero para mostrar el mensaje del servidor (p. ej. el aviso
  // amable de rate-limit 429) en vez de un código genérico.
  const data = (await response.json().catch(() => null)) as {
    verdict?: AiVerdict
    error?: string
  } | null

  if (!response.ok || !data?.verdict) {
    throw new Error(data?.error ?? `No se pudo analizar la imagen (error ${response.status}).`)
  }
  return data.verdict
}
