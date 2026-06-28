# Apoyo de IA de visión (segunda señal)
**Status:** Verified | **Version:** 1.0
**Roadmap:** #19 — Extensiones (Fase 2)
**Depends on:** specs/photo-capture.md, specs/result-screen.md, specs/backend-serverless.md

> Implementada y verificada en producción (https://sismocheck-ve.netlify.app). Panel opt-in que
> envía la primera foto a un proxy serverless (Google Gemini Flash, visión) y muestra una segunda
> señal preliminar. **No determina el semáforo**: el riesgo lo define el checklist.

## Objetivo
Ofrecer, de forma **opcional y bajo demanda**, una "segunda opinión" automática sobre la foto del
daño, sin comprometer el principio del MVP (100% offline y sin costo por defecto).

## Requisitos
- **FR-1** El panel de IA solo se renderiza si `VITE_AI_API_URL` está definido en build
  (`AI_ENABLED`). Sin esa variable, la app sigue 100% offline y sin costo, sin llamadas de red.
- **FR-2** Es **opt-in**: el usuario pulsa "Analizar la foto con IA"; el gasto solo ocurre bajo
  demanda, nunca automáticamente.
- **FR-3** Analiza la **primera foto** de la evaluación; la redimensiona a ~1024px de lado mayor
  (JPEG, calidad 0.8) antes de enviar — palanca #1 de ahorro de tokens.
- **FR-4** Envía `{ imageBase64, mediaType }` por POST al proxy y recibe `{ verdict }` con la forma
  `AiVerdict` (`observaciones`, `patrones[]`, `severidadSugerida`, `confianza`, `advertencia`).
- **FR-5** Muestra severidad aparente (con color del semáforo: verde/amarillo/rojo), confianza,
  observaciones, patrones y la advertencia.
- **FR-6** Estados `idle | loading | done | error` con mensajes claros; requiere conexión.
- **FR-7** La IA es **segunda señal y NO determina el resultado**; el semáforo lo fija el checklist.
  Disclaimer visible en el panel.

## Backend (delegado a specs/backend-serverless.md)
- Proxy `netlify/functions/analyze.mts` → **Google Gemini 2.5 Flash** (visión) con salida JSON
  estructurada (`responseSchema`). La API key (`GEMINI_API_KEY`) vive solo en el entorno de Netlify.
- Guardrails: allowlist de origen (CORS, `ALLOWED_ORIGINS`), solo POST, límite de tamaño
  (`MAX_BASE64_CHARS` ≈ 2,2 MB).

## Criterios de aceptación
- Con `VITE_AI_API_URL` configurado, aparece el botón en la pantalla de resultado y al pulsarlo
  devuelve un `verdict` válido. ✓ (verificado en prod: POST a `/.netlify/functions/analyze` → HTTP 200,
  `usage.modality: IMAGE`, JSON con las 5 claves).
- Sin `VITE_AI_API_URL`, el panel no se renderiza y no hay llamadas de red. ✓
- La foto se redimensiona antes de enviar. ✓
- Origen no permitido → 403; imagen muy grande → 413; método ≠ POST → 405. ✓

## Datos / archivos
- `src/features/ai/types.ts` — `AiVerdict`, `AiSeverity`.
- `src/features/ai/resizeImage.ts` — `resizeImageToBase64()`.
- `src/features/ai/analyzeImage.ts` — `AI_ENABLED`, `analyzePhoto()` (lee `VITE_AI_API_URL`).
- `src/features/ai/AiAnalysisPanel.tsx` — panel opt-in.
- `src/features/result/ResultPage.tsx` — integración (`{AI_ENABLED && firstPhoto && <AiAnalysisPanel/>}`).
- `src/vite-env.d.ts` — tipado de `VITE_AI_API_URL`.
- `netlify/functions/analyze.mts`, `netlify.toml`, `.env.example` — backend serverless.
- `docs/ai-backend-netlify.md` — guía de despliegue.

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 2026-06-28 | jr-build-spec — oficializa la feature implementada; backend migrado a Gemini Flash y desplegado en Netlify (verificado en prod) |
