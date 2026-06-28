# Backend de IA (prueba en Netlify)

Proxy serverless que recibe una foto, la envía a **Claude Haiku 4.5 (visión)** y devuelve una
**segunda señal preliminar** sobre el daño. La API key vive solo en Netlify, nunca en el cliente.

> Es opcional y está **apagado por defecto**: si `VITE_AI_API_URL` no está definido, el botón de IA
> no aparece y la app sigue 100% offline y sin costo. La IA **no** determina el semáforo; solo
> complementa. El riesgo lo define el checklist.

## Arquitectura
- **Función:** `netlify/functions/analyze.mts` (Netlify Functions v2). Usa `@anthropic-ai/sdk`.
- **Frontend:** botón opt-in en la pantalla de resultado (`src/features/ai/`). Redimensiona la foto
  a ~1024px antes de enviar (palanca #1 de ahorro de tokens).
- **Costo estimado:** ~US$0,003 por imagen con Haiku (≈ US$3 por 1.000 análisis).

## Pasos para probar

### 1. Instala Netlify CLI e inicia sesión (lo haces tú en tu terminal)
```bash
npm i -g netlify-cli
netlify login
```

### 2. Prueba local
```bash
# en la raíz del proyecto
echo "VITE_AI_API_URL=http://localhost:8888/.netlify/functions/analyze" > .env.local
ANTHROPIC_API_KEY=sk-ant-... netlify dev
```
`netlify dev` levanta el frontend (Vite) y la función juntos en http://localhost:8888.
Haz una evaluación con foto y pulsa **“Analizar la foto con IA”** en el resultado.

### 3. Despliega la función a Netlify
```bash
netlify deploy --build --prod
```
Luego, en el panel de Netlify del sitio → **Site settings → Environment variables**, define:

| Variable | Valor |
|---|---|
| `ANTHROPIC_API_KEY` | Tu clave de Anthropic |
| `ALLOWED_ORIGINS` | `https://jahiker.github.io` (y `http://localhost:5173` para dev) |

### 4. Conecta el frontend (GitHub Pages) con la función
La función queda en `https://<tu-sitio>.netlify.app/.netlify/functions/analyze`.
En el workflow de GitHub Pages, expón esa URL como `VITE_AI_API_URL` al build, p. ej. agregando
en `.github/workflows/deploy.yml` (paso Build):

```yaml
        env:
          VITE_BASE: /${{ github.event.repository.name }}/
          VITE_AI_API_URL: https://<tu-sitio>.netlify.app/.netlify/functions/analyze
```

(O guárdala como *Repository variable* y referénciala con `${{ vars.VITE_AI_API_URL }}`.)

## Guardrails de costo / abuso
- **Allowlist de origen** (`ALLOWED_ORIGINS`): solo tu dominio puede llamar a la función.
- **Solo POST** y **límite de tamaño** de imagen en la función.
- **Tope de gasto definitivo:** configúralo en la **consola de Anthropic** (límite de uso mensual).
  Es el backstop más confiable.
- Pendiente de endurecer (cuando pase de prueba): rate-limit por IP y contador mensual (p. ej. con
  Netlify Blobs).

## Cuando adquieras el VPS
La lógica de la función (`analyze.mts`) es portable: el mismo código (con `@anthropic-ai/sdk` y
`fetch` estándar) corre en cualquier runtime Node/serverless. Migrar = mover el handler y las
variables de entorno.
