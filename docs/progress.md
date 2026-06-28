# Progress Log

Registro cronológico de avances del proyecto. Cada entrada documenta qué se hizo, con qué skill y qué quedó pendiente.

---

## 2026-06-27 — jr-vision — SismoCheck VE
Created docs/vision.md (v1.0). Pendientes: metodología/aval técnico-legal, disclaimer final, nombre definitivo.

## 2026-06-27 — jr-arch — SismoCheck VE
Created docs/architecture.md and PROJECT.md. Stack: React 18 + Vite + TS, PWA 100% cliente, Zustand, IndexedDB (idb), vite-plugin-pwa, jsPDF/html-to-image, deploy GitHub Pages; serverless en Fase 2. Integrado JKR Design System como tokens (color/tipo, dark-mode-first; semáforo = success/warn/error; fuentes auto-hospedadas para offline). Pendientes: fuente normativa exacta + validador de la heurística, disclaimer final, nombre del repo (define base path).

## 2026-06-27 — jr-roadmap — SismoCheck VE
Created docs/roadmap.md and 19 spec placeholders in specs/ (+ specs/fixes/). MVP = 14 features (6 Fundación + 8 Núcleo), Fase 2 = 5. Fase 1 arranca con #1 setup-scaffold; camino crítico de producto: #7 checklist-definition → #8 heuristic-engine → #9 wizard → #10 result.

## 2026-06-27 — deep-research — Respaldo metodológico del checklist
Investigación citada (23 afirmaciones verificadas) guardada en docs/research/checklist-methodology-research.md. Base: ATC-20 (6 condiciones, posteo verde/amarillo/rojo), ANIH Boletín 61 VE (riesgo más desfavorable domina), FUNVISIS (no reingresar), umbrales de grieta (JBDPA, referencias visuales en vez de mm). Ajuste de producto: quitar pregunta de colapso; lenguaje accesible + ejemplo gráfico por pregunta.

## 2026-06-27 — autopiloto MVP — SismoCheck VE
Publicado: repo https://github.com/Jahiker/sismocheck-ve (público) y deploy en vivo en https://jahiker.github.io/sismocheck-ve/ vía GitHub Actions (build+deploy verde, base path /sismocheck-ve/ correcto).

## 2026-06-27 — Fase 2 (prueba) — ai-vision-assist vía Netlify
Primera prueba del análisis de imagen con IA (segunda señal). Backend: netlify/functions/analyze.mts (proxy a Claude Haiku 4.5 visión, @anthropic-ai/sdk, guardrails CORS/método/tamaño, key solo en env). Frontend: src/features/ai/ (resize a 1024px + analyze), panel opt-in en ResultPage, gated por VITE_AI_API_URL (apagado por defecto → sitio en vivo sin cambios, sin costo). Docs: docs/ai-backend-netlify.md. Costo ~US$0,003/imagen (Haiku). Pendiente del usuario: login Netlify + set ANTHROPIC_API_KEY/ALLOWED_ORIGINS + conectar VITE_AI_API_URL. Endurecer luego: rate-limit por IP + tope mensual. Verificado: tsc, 10/10 tests, build (SDK no se bundlea).

## 2026-06-27 — jr-iterate-spec — wizard + checklist-definition + home + nueva emergency-contacts
3 cambios (modo default). (1) checklist-wizard v1.1: campos del paso 1 opcionales + nombre automático "Evaluación DD/MM HH:MM". (2) checklist-definition v1.1: ilustraciones rediseñadas (columna vs pared de bloque vs divisoria) + etiqueta por gráfico. (3) home-onboarding v1.1 + nueva spec emergency-contacts v1.0: página /recursos con autoridades (Bomberos 171, Protección Civil, FUNVISIS, Cruz Roja), personas desaparecidas (Encuéntralos) y donaciones (WCK, Cáritas, We Love, World Vision, Direct Relief), enlazada desde Home y el shell. Verificado: tsc limpio, 10/10 tests, build OK, smoke E2E (recursos + wizard con gráfico/caption + paso opcional).

Implementadas y verificadas las 14 specs del MVP (Fase 0 + Fase 1). Stack montado: Vite+React+TS, Tailwind con tokens JKR, fuentes self-host (subset latino), HashRouter, IndexedDB (idb), Zustand, vite-plugin-pwa, jsPDF+html-to-image (lazy). Verificación: tsc limpio, 10/10 tests (heurística), build OK (bundle inicial 243 kB, SW+manifest generados, 34 entradas precache), smoke E2E con navegador (home, wizard+validación+ilustración, resultado rojo, historial). Bloqueante antes de publicar: validación de la heurística por ingeniero colegiado + disclaimer legal final + texto COVENIN 1756.

## 2026-06-28 — Fase 2 — IA migrada a Gemini + desplegada en Netlify
Migrado el proxy de análisis de imagen de **Claude Haiku 4.5 (`@anthropic-ai/sdk`)** a **Google Gemini 2.5 Flash (`@google/genai`)** con salida JSON estructurada (`responseSchema`), conservando `SYSTEM`, guardrails (CORS/método/tamaño) y el contrato `{imageBase64,mediaType}→{verdict,usage}`. Var de entorno `ANTHROPIC_API_KEY`→`GEMINI_API_KEY`. Sin cambios en el frontend. Verificado: tsc limpio, 10/10 tests, build OK, prueba end-to-end real (HTTP 200, `usage.modality: IMAGE`, JSON con las 5 claves) + guardrails (405/413/400/204/403).

**Desplegado a producción (todo a Netlify):** sitio `sismocheck-ve` (team `jahiker`) → https://sismocheck-ve.netlify.app (app + función). Env vars en prod: `GEMINI_API_KEY` (secreto), `VITE_AI_API_URL=/.netlify/functions/analyze`, `ALLOWED_ORIGINS=https://sismocheck-ve.netlify.app`. Smoke test en prod OK (200 con foto, 403 origen no permitido, página 200). El deploy de GitHub Pages sigue intacto en paralelo (sin IA, por estático). Tier gratis de Gemini para la prueba (nota: puede usar datos para entrenamiento → tier de pago o local para producción).

## 2026-06-28 — jr-drift + oficialización de specs Fase 2
Drift detectado: código de IA en producción con specs aún en Pending. Reconciliado: `ai-vision-assist` v1.0 → **Verified** (dueño de la función + frontend IA). `backend-serverless` reenfocado a Pending parcial (infra base ya construida; envío a autoridades + mapa agregado siguen pendientes). `result-screen` con sección `## Post-verification changes` (integración del panel de IA opt-in; semáforo sin cambios). Doc `docs/ai-backend-netlify.md` actualizado a Gemini + despliegue real.

## 2026-06-28 — jr-iterate-spec — home-onboarding + photo-capture + ai-vision-assist
3 iteraciones (modo default), todas Status: Draft. (1) home-onboarding v1.2: enlace a /recursos con más protagonismo (estilo danger = rojo semáforo + icono hospital a la izquierda) + nuevo botón "Analizar una foto" en Home (gated por AI_ENABLED). (2) photo-capture v1.1: permitir subir desde galería además de tomar con cámara, en toda captura de foto. (3) ai-vision-assist v1.1: FR-8 nuevo punto de entrada directo desde Home (foto cámara/galería → IA sin completar el checklist). Pendiente: implementar con /jr-exe-spec.

## 2026-06-28 — jr-exe-spec (auto) — home-onboarding + photo-capture + ai-vision-assist
Implementadas las 3 iteraciones (Status: Implemented). Nuevos: `src/components/HospitalIcon.tsx`, `src/features/capture/PhotoPicker.tsx` (cámara+galería), `src/features/ai/PhotoAnalysisPage.tsx` (ruta `/analisis`). Modificados: `HomePage.tsx` (enlace /recursos danger + icono hospital, botón "Analizar una foto" gated por AI_ENABLED), `Layout.tsx` (shell), `PhotoCapture.tsx` (usa PhotoPicker), `AiAnalysisPanel.tsx` (copy genérico), `App.tsx` (ruta). Verificación: tsc limpio, lint sin nuevos warnings, 10/10 tests, build OK + verificación E2E en navegador con `netlify dev` (Playwright): Home con botón IA + tarjeta Recursos roja con icono de hospital, /analisis con picker cámara/galería + preview + panel IA.

**Bug encontrado y corregido durante la verificación:** `gemini-2.5-flash` es modelo *thinking*; sin tope, el razonamiento consumía `maxOutputTokens: 1024` y truncaba el JSON de forma intermitente (~1/6) → `parseVerdict` lanzaba "Respuesta sin JSON" → 502. Fix en `netlify/functions/analyze.mts`: `thinkingConfig: { thinkingBudget: 0 }` (verificado: respuestas sin `thoughtsTokenCount`, JSON íntegro). ⚠️ Producción (Netlify) aún corre el código sin este fix → requiere re-deploy. Nota: el tier gratis limita a 20 req/min (429 bajo ráfaga), reportado correctamente por la función.

## 2026-06-28 — manejo amable del 429 (rate-limit) — ai-vision-assist
`netlify/functions/analyze.mts`: el catch detecta 429/RESOURCE_EXHAUSTED de Gemini y responde HTTP 429 con mensaje amable ("...muchas solicitudes... espera ~1 minuto...") en vez del 502 genérico. `src/features/ai/analyzeImage.ts`: lee el cuerpo de la respuesta primero y muestra el `error` del servidor (antes lanzaba un código genérico en `!response.ok`). Verificado: tsc limpio, 10/10 tests, sin nuevos warnings. Pendiente de probar por el usuario tras el deploy.

## 2026-06-28 — ai-vision-assist v1.2 — compartir el resultado del análisis de foto
FR-9: tras el análisis directo, botones para **compartir como imagen** (Web Share API + fallback descarga) o **descargar en PDF**, reutilizando `shareReportImage`/`downloadReportPdf` (report-share). Nuevo `src/features/ai/AiReportCard.tsx` (tarjeta foto+veredicto, colores hex para html-to-image). `AiAnalysisPanel` gana callback opcional `onResult` (ResultPage no lo usa → sin impacto). `PhotoAnalysisPage` cablea botones + tarjeta offscreen. Verificado: tsc limpio, 10/10 tests, build OK, lint sin nuevos warnings; en navegador (netlify dev) se validó el panel y, de paso, el mensaje amable de 429. El compartir reutiliza utilidades ya probadas en ResultPage (prod). Pendiente de prueba E2E del usuario tras deploy (limitado por rate-limit del tier gratis durante la verificación).

## 2026-06-28 — jr-drift + jr-verify-spec — cierre de las 3 specs Implemented
Drift (read-only): sin coverage drift; 1 spec drift controlado (`result-screen`, autodocumentado en `## Post-verification changes` — panel IA opt-in, semáforo sin cambios); trazabilidad `// spec:` intacta (4 comentarios, todos a specs válidas). Verificadas las 3 specs Implemented (modo default, auditoría de cobertura de código), todas a **Verified** con cobertura 100% y 0 gaps:
- `photo-capture` v1.1: cámara + galería (PhotoPicker) reusado en checklist y análisis directo; blob/persistencia intactos.
- `home-onboarding` v1.2: FR-A /recursos danger + icono hospital (Home y shell); FR-B botón "Analizar una foto" gated por AI_ENABLED; onboarding/disclaimer/CTA sin cambios.
- `ai-vision-assist` v1.2: FR-1..9 + 4 ACs (gate, opt-in, resize 1024, contrato, estados, guardrails 403/413/405, entrada directa /analisis, compartir imagen/PDF).
Gates: tsc limpio, 10/10 tests, build OK (precache 34 entradas). **Pendiente (ops, no bloquea specs):** re-deploy de Netlify para llevar el fix `thinkingBudget: 0` y el 429 amable a producción; prueba E2E del usuario de FR-9 (compartir) en vivo.
