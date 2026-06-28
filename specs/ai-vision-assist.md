# Apoyo de IA de visión (segunda señal)
**Status:** Verified | **Version:** 1.2
**Roadmap:** #19 — Extensiones (Fase 2)
**Depends on:** specs/photo-capture.md, specs/result-screen.md, specs/backend-serverless.md, specs/home-onboarding.md, specs/report-share.md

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
- **FR-8** ✨ Nuevo en v1.1: **punto de entrada directo desde Home** ([[home-onboarding]]). El
  usuario puede tomar o **subir una foto desde la galería** ([[photo-capture]]) y obtener la segunda
  señal de IA **sin completar el checklist**. Solo disponible si la IA está habilitada
  (`AI_ENABLED`). Mantiene el mismo disclaimer de FR-7: es una señal preliminar, no un dictamen, y
  para el riesgo estructural recomienda hacer la evaluación completa.
- **FR-9** ✨ Nuevo en v1.2: tras el análisis directo, **compartir el resultado**. Se genera una
  tarjeta (`AiReportCard`: foto + severidad + confianza + observaciones + patrones + advertencia)
  que se comparte como **imagen vía Web Share API** (con fallback a descarga) o se **descarga en
  PDF**, reutilizando `shareReportImage`/`downloadReportPdf` ([[report-share]]). Los botones solo
  aparecen cuando hay veredicto.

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
- `src/features/ai/AiAnalysisPanel.tsx` — panel opt-in (reutilizado en resultado y análisis directo).
- `src/features/ai/PhotoAnalysisPage.tsx` — ✨ v1.1: vista de análisis directo (ruta `/analisis`).
- `src/features/capture/PhotoPicker.tsx` — ✨ v1.1: picker cámara/galería reutilizable.
- `src/features/result/ResultPage.tsx` — integración (`{AI_ENABLED && firstPhoto && <AiAnalysisPanel/>}`).
- `src/app/App.tsx` — ✨ v1.1: ruta `/analisis`.
- `src/vite-env.d.ts` — tipado de `VITE_AI_API_URL`.
- `netlify/functions/analyze.mts`, `netlify.toml`, `.env.example` — backend serverless.
- `docs/ai-backend-netlify.md` — guía de despliegue.

## Affected Files (v1.1 — jr-exe-spec)
| Archivo | Acción | Descripción |
|---|---|---|
| `src/features/ai/PhotoAnalysisPage.tsx` | CREATE | Vista de análisis directo (foto → IA, sin checklist) |
| `src/features/capture/PhotoPicker.tsx` | CREATE | Picker cámara/galería reutilizable |
| `src/app/App.tsx` | MODIFY | Ruta `/analisis` |
| `src/features/ai/AiAnalysisPanel.tsx` | MODIFY | Copy genérico ("sobre la foto") para reutilizar fuera del resultado |
| `netlify/functions/analyze.mts` | MODIFY | Fix: `thinkingConfig: { thinkingBudget: 0 }` (evita truncar el JSON con gemini-2.5-flash) |

## Affected Files (v1.2 — jr-exe-spec)
| Archivo | Acción | Descripción |
|---|---|---|
| `src/features/ai/AiReportCard.tsx` | CREATE | Tarjeta compartible del análisis (foto + veredicto), colores en hex |
| `src/features/ai/AiAnalysisPanel.tsx` | MODIFY | Callback opcional `onResult(verdict)` para construir el reporte |
| `src/features/ai/PhotoAnalysisPage.tsx` | MODIFY | Botones Compartir/PDF (reutiliza shareReportImage/downloadReportPdf) + tarjeta offscreen |

## Delta v1.1
### Cambia respecto a v1.0
- Nuevo **punto de entrada directo desde Home** (FR-8): foto (cámara o galería) → análisis de IA
  sin checklist.
### No cambia
- El panel opt-in en la pantalla de resultado (FR-1…FR-7), el backend, los guardrails ni el
  contrato. La IA sigue siendo segunda señal opcional que no determina el semáforo.
### Riesgo de regresión
- Bajo. Reutiliza `analyzePhoto()` y `AiAnalysisPanel`/lógica existente; suma una ruta/vista nueva
  y un punto de captura. Afectados previstos: `src/features/ai/*` (nueva vista de análisis directo),
  `src/features/home/HomePage.tsx`, ruteo en `src/app/App.tsx`, `src/features/capture/PhotoCapture.tsx`.

## Delta v1.2
### Cambia respecto a v1.1
- Compartir el resultado del análisis directo (FR-9): imagen (Web Share) o PDF, vía la tarjeta
  `AiReportCard`, reutilizando las utilidades de [[report-share]].
### No cambia
- El análisis (FR-1…FR-8), el backend ni el contrato. Los botones solo aparecen con veredicto.
### Riesgo de regresión
- Bajo. Reutiliza `shareReportImage`/`downloadReportPdf` ya probados en `ResultPage`. `AiAnalysisPanel`
  suma un callback opcional (ResultPage no lo usa → sin impacto).

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 2026-06-28 | jr-build-spec — oficializa la feature implementada; backend migrado a Gemini Flash y desplegado en Netlify (verificado en prod) |
| 1.1 | 2026-06-28 | jr-iterate-spec — punto de entrada directo desde Home (foto cámara/galería → IA sin checklist) |
| 1.1 | 2026-06-28 | jr-exe-spec — implementado (PhotoAnalysisPage + ruta /analisis); verificado en navegador con netlify dev; fix de thinking en el proxy (truncado intermitente del JSON) |
| 1.2 | 2026-06-28 | jr-iterate+exe — compartir el resultado del análisis (imagen/PDF) vía AiReportCard, reutilizando report-share; verificado parcialmente en navegador (panel + 429 amable) |
| 1.2 | 2026-06-28 | jr-verify-spec — Verified. Cobertura 100% (FR-1..9 + 4 ACs: gate AI_ENABLED, opt-in, resize 1024, contrato, estados, guardrails 403/413/405, entrada directa /analisis, compartir imagen/PDF). Gaps: 0. tsc limpio, 10/10 tests, build OK. Salvedad: re-deploy de Netlify pendiente para llevar el fix thinkingBudget a prod |
