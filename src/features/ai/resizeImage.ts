/**
 * Redimensiona una imagen a un lado máximo (por defecto 1024px) y la devuelve
 * como base64 JPEG. Es la palanca #1 de ahorro de costo: menos píxeles =
 * menos tokens de imagen enviados a la IA.
 */
export async function resizeImageToBase64(
  blob: Blob,
  maxEdge = 1024,
  quality = 0.8,
): Promise<{ base64: string; mediaType: string }> {
  const bitmap = await createImageBitmap(blob)
  const longest = Math.max(bitmap.width, bitmap.height)
  const scale = Math.min(1, maxEdge / longest)
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('No se pudo procesar la imagen')
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close?.()

  const dataUrl = canvas.toDataURL('image/jpeg', quality)
  const base64 = dataUrl.split(',')[1] ?? ''
  return { base64, mediaType: 'image/jpeg' }
}
