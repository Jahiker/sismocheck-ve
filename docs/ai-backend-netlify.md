# Backend de IA (en Netlify)

Proxy serverless que recibe una foto, la envía a **Google Gemini 2.5 Flash (visión)** y devuelve una
**segunda señal preliminar** sobre el daño. La API key vive solo en Netlify, nunca en el cliente.

> **En vivo:** https://sismocheck-ve.netlify.app (app + función desplegadas en el mismo sitio).

> Es opcional y está **apagado por defecto**: si `VITE_AI_API_URL` no está definido, el botón de IA
> no aparece y la app sigue 100% offline y sin costo. La IA **no** determina el semáforo; solo
> complementa. El riesgo lo define el checklist.

## Arquitectura
- **Función:** `netlify/functions/analyze.mts` (Netlify Functions v2). Usa `@google/genai` con salida
  JSON estructurada (`responseSchema`).
- **Frontend:** botón opt-in en la pantalla de resultado (`src/features/ai/`). Redimensiona la foto
  a ~1024px antes de enviar (palanca #1 de ahorro de tokens).
- **Modelo:** `gemini-2.5-flash` (usar `gemini-2.0-flash` si se topa el rate limit gratuito).
- **Costo:** **tier gratis** de Gemini para la prueba. ⚠️ El tier gratis puede usar las imágenes para
  entrenamiento; para producción con fotos sensibles, usar tier de pago o un modelo local.

## Despliegue actual (todo a Netlify)
El sitio Netlify `sismocheck-ve` (team `jahiker`) sirve la app **y** la función. Variables de entorno
configuradas en el sitio (contexto producción):

| Variable | Valor | Contexto |
|---|---|---|
| `GEMINI_API_KEY` | clave de Google AI Studio | secreto (producción) |
| `VITE_AI_API_URL` | `/.netlify/functions/analyze` (relativo, mismo origen) | all |
| `ALLOWED_ORIGINS` | `https://sismocheck-ve.netlify.app` | all |

Para **re-desplegar** tras cambios (la key ya vive en Netlify, no hace falta `.env` local):
```bash
netlify deploy --build --prod
```

## Prueba local
```bash
# en la raíz del proyecto: .env con la key del lado servidor
echo "GEMINI_API_KEY=AIza..." > .env
echo "VITE_AI_API_URL=http://localhost:8888/.netlify/functions/analyze" > .env.local
netlify dev
```
`netlify dev` levanta el frontend (Vite) y la función juntos en http://localhost:8888.
Haz una evaluación con foto y pulsa **“Analizar la foto con IA”** en el resultado.

## Alternativa: app en GitHub Pages, función en Netlify
Si prefieres mantener la app en GitHub Pages y solo la función en Netlify, apunta
`VITE_AI_API_URL` a la URL absoluta (`https://<tu-sitio>.netlify.app/.netlify/functions/analyze`)
e incluye el origen de Pages en `ALLOWED_ORIGINS`. En `.github/workflows/deploy.yml` (paso Build):

```yaml
        env:
          VITE_BASE: /${{ github.event.repository.name }}/
          VITE_AI_API_URL: https://<tu-sitio>.netlify.app/.netlify/functions/analyze
```

## Guardrails de costo / abuso
- **Allowlist de origen** (`ALLOWED_ORIGINS`): solo tu dominio puede llamar a la función.
- **Solo POST** y **límite de tamaño** de imagen en la función (`MAX_BASE64_CHARS`).
- **Tope de gasto definitivo:** configúralo en **Google AI Studio** (límite de uso). Es el backstop
  más confiable.
- Pendiente de endurecer (cuando pase de prueba): rate-limit por IP y contador mensual (p. ej. con
  Netlify Blobs). Ver [[backend-serverless]].

## Portabilidad
La lógica de `analyze.mts` es portable: el mismo código (con `@google/genai` y `fetch` estándar)
corre en cualquier runtime Node/serverless. Migrar = mover el handler y las variables de entorno.
