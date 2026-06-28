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
