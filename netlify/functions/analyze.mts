import { GoogleGenAI, Type } from '@google/genai'

/**
 * Proxy de análisis de imagen (SEGUNDA SEÑAL preliminar) hacia Google Gemini Flash.
 * La API key vive solo en el entorno de Netlify, nunca en el cliente.
 *
 * Variables de entorno:
 *   GEMINI_API_KEY  (requerida) — clave del API de Google AI Studio (tier gratis)
 *   ALLOWED_ORIGINS (recomendada) — orígenes permitidos separados por coma
 *                    p.ej. "https://jahiker.github.io,http://localhost:5173"
 *
 * Guardrails incluidos: allowlist de origen (CORS), solo POST, límite de tamaño.
 * Tope de gasto definitivo: configúralo también en la consola de Google AI Studio.
 * Nota: el tier gratis de Gemini puede usar los datos para entrenamiento.
 */

const MODEL = 'gemini-2.5-flash' // usa 'gemini-2.0-flash' si topas el rate limit gratuito
const MAX_BASE64_CHARS = 3_000_000 // ~2,2 MB de imagen

/** Esquema de salida: obliga a Gemini a devolver JSON con la forma de AiVerdict. */
const VERDICT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    observaciones: { type: Type.STRING },
    patrones: { type: Type.ARRAY, items: { type: Type.STRING } },
    severidadSugerida: { type: Type.STRING, enum: ['ninguna', 'leve', 'moderada', 'grave'] },
    confianza: { type: Type.STRING, enum: ['baja', 'media', 'alta'] },
    advertencia: { type: Type.STRING },
  },
  required: ['observaciones', 'patrones', 'severidadSugerida', 'confianza', 'advertencia'],
}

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

  const apiKey = process.env.GEMINI_API_KEY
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

  const ai = new GoogleGenAI({ apiKey })

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: [
        {
          role: 'user',
          parts: [
            { inlineData: { mimeType: mediaType, data: imageBase64 } },
            {
              text: 'Analiza esta foto de un posible daño estructural y responde solo con el JSON indicado.',
            },
          ],
        },
      ],
      config: {
        systemInstruction: SYSTEM,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json',
        responseSchema: VERDICT_SCHEMA,
        // gemini-2.5-flash es un modelo "thinking": sin este tope, el razonamiento
        // consume maxOutputTokens y trunca el JSON (finishReason MAX_TOKENS → texto
        // vacío → "Respuesta sin JSON"). Para una extracción estructurada no hace
        // falta thinking; desactivarlo lo hace determinista, más rápido y barato.
        thinkingConfig: { thinkingBudget: 0 },
      },
    })

    const verdict = parseVerdict(response.text ?? '')

    return jsonResponse({ verdict, usage: response.usageMetadata }, 200, cors)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    // El tier gratis de Gemini limita las solicitudes por minuto: al superarlas
    // devuelve 429 / RESOURCE_EXHAUSTED. Lo pasamos como 429 con mensaje amable
    // en vez de un 502 genérico, para que el usuario sepa que solo debe esperar.
    const status = (error as { status?: number })?.status
    const isRateLimited =
      status === 429 || /\b429\b|RESOURCE_EXHAUSTED|quota|rate.?limit/i.test(detail)
    if (isRateLimited) {
      return jsonResponse(
        {
          error:
            'El servicio de IA está recibiendo muchas solicitudes ahora mismo. Espera alrededor de un minuto y vuelve a intentarlo.',
        },
        429,
        cors,
      )
    }
    return jsonResponse({ error: 'No se pudo analizar la imagen', detail }, 502, cors)
  }
}
