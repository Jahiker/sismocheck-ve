# Backend serverless + envío a autoridades / mapa agregado
**Status:** Pending (parcial — infra base ya construida)
**Roadmap:** #18 — Extensiones (Fase 2)
**Depends on:** MVP completo (Fase 0 + Fase 1)

> **Infraestructura serverless: ya implementada.** La base (Netlify Functions v2 + esbuild,
> función `netlify/functions/analyze.mts`, `netlify.toml`, despliegue en Netlify, manejo de
> secretos por entorno y guardrails CORS/método/tamaño) fue construida y desplegada como parte de
> [[ai-vision-assist]] (proxy de IA en producción: https://sismocheck-ve.netlify.app).
>
> **Alcance propio de esta spec: aún Pending.** Lo que falta por construir es el envío de reportes
> a autoridades y el mapa agregado de daños. Cuando sea su turno, ejecuta `/jr-build-spec`.

## Pendiente (no implementado)
- Endpoint(s) para **enviar un reporte** (resultado + foto + geolocalización opcional) a una
  autoridad / repositorio central, con consentimiento explícito del usuario.
- **Mapa agregado** de daños reportados (vista de calor / marcadores), respetando privacidad.
- Endurecer la infra existente para uso no-prueba: **rate-limit por IP** y **tope mensual**
  (p. ej. con Netlify Blobs), además del límite de gasto en la consola del proveedor de IA.
  - ✅ Hecho: el 429/RESOURCE_EXHAUSTED de Gemini se reporta como HTTP 429 con mensaje amable
    (ver [[ai-vision-assist]], `analyze.mts`). Falta el rate-limit propio por IP y el tope mensual.

## Ya construido (vía ai-vision-assist, ver esa spec)
- `netlify/functions/analyze.mts` — proxy serverless (Gemini Flash), key solo en entorno.
- `netlify.toml` — build + functions (esbuild).
- Guardrails: allowlist de origen (`ALLOWED_ORIGINS`), solo POST, límite de tamaño.
