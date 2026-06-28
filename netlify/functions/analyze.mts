import Anthropic from '@anthropic-ai/sdk'

/**
 * Proxy de análisis de imagen (SEGUNDA SEÑAL preliminar) hacia Claude Haiku 4.5.
 * La API key vive solo en el entorno de Netlify, nunca en el cliente.
 *
 * Variables de entorno:
 *   ANTHROPIC_API_KEY  (requerida) — clave de Anthropic
 *   ALLOWED_ORIGINS    (recomendada) — orígenes permitidos separados por coma
 *                       p.ej. "https://jahiker.github.io,http://localhost:5173"
 *
 * Guardrails incluidos: allowlist de origen (CORS), solo POST, límite de tamaño.
 * Tope de gasto definitivo: configúralo también en la consola de Anthropic.
 */

const MODEL = 'claude-haiku-4-5'
const MAX_BASE64_CHARS = 3_000_000 // ~2,2 MB de imagen

const SYSTEM = [
  'Eres un asistente que ofrece una SEGUNDA SEÑAL preliminar sobre daños visibles',
  'en una foto de una edificación tras un sismo. NO eres ingeniero y NO emites dictámenes.',
  'Describe brevemente lo que se ve, identifica patrones de grietas relevantes',
  '(diagonal/cortante, en "X", escalonada en bloques, capilar/fina) y señales graves',
  '(acero/cabilla expuesta, concreto aplastado, desplazamiento, abombamiento).',
  'Estima una severidad APARENTE y tu nivel de confianza. Si la foto no permite concluir,',
  'dilo y usa confianza "baja". Responde SIEMPRE en español y ÚNICAMENTE con un objeto JSON',
  'válido (sin texto adicional, sin ```), con exactamente estas claves:',
  '{"observaciones": string, "patrones": string[],',
  '"severidadSugerida": "ninguna"|"leve"|"moderada"|"grave",',
  '"confianza": "baja"|"media"|"alta", "advertencia": string}.',
  'En "advertencia" recuerda que es un análisis preliminar que no sustituye la inspección',
  'de un ingeniero estructural.',
].join(' ')

function corsHeaders(origin: string | null, allowed: string[]): Record<string, string> {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    Vary: 'Origin',
  }
  // Si no hay allowlist configurada, permite cualquier origen (solo para pruebas).
  if (allowed.length === 0) {
    headers['Access-Control-Allow-Origin'] = origin ?? '*'
  } else if (origin && allowed.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }
  return headers
}

function jsonResponse(body: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  })
}

/** Extrae el primer objeto JSON del texto, tolerante a envolturas. */
function parseVerdict(text: string): unknown {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('Respuesta sin JSON')
  return JSON.parse(text.slice(start, end + 1))
}

export default async (req: Request): Promise<Response> => {
  const allowed = (process.env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  const origin = req.headers.get('origin')
  const cors = corsHeaders(origin, allowed)

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
  if (req.method !== 'POST') return jsonResponse({ error: 'Método no permitido' }, 405, cors)

  if (allowed.length > 0 && !(origin && allowed.includes(origin))) {
    return jsonResponse({ error: 'Origen no permitido' }, 403, cors)
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return jsonResponse({ error: 'Servidor sin configurar (falta API key)' }, 500, cors)

  let payload: { imageBase64?: unknown; mediaType?: unknown }
  try {
    payload = await req.json()
  } catch {
    return jsonResponse({ error: 'JSON inválido' }, 400, cors)
  }

  const imageBase64 = payload.imageBase64
  if (typeof imageBase64 !== 'string' || imageBase64.length === 0) {
    return jsonResponse({ error: 'Falta imageBase64' }, 400, cors)
  }
  if (imageBase64.length > MAX_BASE64_CHARS) {
    return jsonResponse({ error: 'Imagen demasiado grande; redimensiónala antes de enviar' }, 413, cors)
  }
  const mediaType =
    typeof payload.mediaType === 'string' && payload.mediaType.startsWith('image/')
      ? payload.mediaType
      : 'image/jpeg'

  const client = new Anthropic({ apiKey })

  try {
    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: SYSTEM,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType as 'image/jpeg' | 'image/png' | 'image/webp',
                data: imageBase64,
              },
            },
            {
              type: 'text',
              text: 'Analiza esta foto de un posible daño estructural y responde solo con el JSON indicado.',
            },
          ],
        },
      ],
    })

    const textBlock = message.content.find((block) => block.type === 'text')
    const text = textBlock && 'text' in textBlock ? textBlock.text : ''
    const verdict = parseVerdict(text)

    return jsonResponse({ verdict, usage: message.usage }, 200, cors)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    return jsonResponse({ error: 'No se pudo analizar la imagen', detail }, 502, cors)
  }
}
