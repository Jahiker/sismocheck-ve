# Roadmap — SismoCheck VE
**Status:** Active | **Date:** 2026-06-27 | **Author:** jr-roadmap | **Based on:** docs/vision.md · docs/architecture.md

## Resumen
| Total features | MVP (F0+F1) | Fase 2 | Técnicas (F0) | Semanas estimadas MVP |
|---|---|---|---|---|
| 19 | 14 | 5 | 6 | ~4–5 semanas |

> MVP = Fase 0 (Fundación, 6) + Fase 1 (Núcleo de producto, 8). Fase 2 (5) es post-MVP.

## Épicas
- **🏗️ Fundación** — Scaffold, identidad visual (tokens JKR), PWA offline, ruteo, almacenamiento local y despliegue.
- **🧠 Dominio & Evaluación** — Checklist (ATC-20) y motor de heurística conservador → semáforo de riesgo.
- **📷 Captura & Evidencia** — Tomar fotos del daño y asociarlas a la evaluación.
- **🖥️ Flujo de usuario** — Home/onboarding, wizard del checklist y pantalla de resultado con disclaimer.
- **📤 Reporte & Persistencia** — Generar/compartir reporte e historial de evaluaciones.
- **✨ Extensiones (Fase 2)** — Geolocalización, backend serverless/envío a autoridades, seguimiento por inmueble, IA de visión y cámara en vivo.

## Orden de ejecución

### 🏗️ FASE 0 — Fundación
| # | Feature | Épica | Valor | Complejidad | Depende de | Spec file |
|---|---|---|---|---|---|---|
| 1 | Scaffold Vite + React + TS | Fundación | Media | Baja | — | specs/setup-scaffold.md |
| 2 | Tokens JKR + fuentes auto-hospedadas (offline) | Fundación | Media | Media | #1 | specs/design-tokens-fonts.md |
| 3 | Ruteo (HashRouter) + app shell/layout | Fundación | Media | Baja | #1 | specs/routing-shell.md |
| 4 | Capa de almacenamiento IndexedDB (idb) | Fundación | Media | Media | #1 | specs/storage-indexeddb.md |
| 5 | PWA instalable + offline (vite-plugin-pwa) | Fundación | Alta | Media | #1, #2 | specs/pwa-offline.md |
| 6 | CI/CD GitHub Actions → GitHub Pages | Fundación | Media | Baja | #1 | specs/cicd-github-pages.md |

### 🚀 FASE 1 — Núcleo MVP
| # | Feature | Épica | Valor | Complejidad | Depende de | Spec file |
|---|---|---|---|---|---|---|
| 7 | Definición del checklist (config ATC-20) + tipos | Dominio & Evaluación | Alta | Media | #1 | specs/checklist-definition.md |
| 8 | Motor de heurística (TS puro, conservador) + tests | Dominio & Evaluación | Alta | Media | #7 | specs/heuristic-engine.md |
| 9 | Wizard del checklist (flujo guiado, Zustand) | Flujo de usuario | Alta | Media | #3, #7, #8 | specs/checklist-wizard.md |
| 10 | Pantalla de resultado: semáforo + recomendaciones + disclaimer | Flujo de usuario | Alta | Media | #8, #9 | specs/result-screen.md |
| 11 | Captura de foto (input capture) → blob | Captura & Evidencia | Alta | Media | #4 | specs/photo-capture.md |
| 12 | Home / inicio + onboarding con disclaimer | Flujo de usuario | Media | Baja | #3 | specs/home-onboarding.md |
| 13 | Reporte (PDF/imagen) + compartir (Web Share) | Reporte & Persistencia | Alta | Media | #10, #11 | specs/report-share.md |
| 14 | Historial de evaluaciones (listar + borrar) | Reporte & Persistencia | Media | Media | #4, #10 | specs/history.md |

### ✨ FASE 2 — Extensiones
| # | Feature | Épica | Valor | Complejidad | Depende de | Spec file |
|---|---|---|---|---|---|---|
| 15 | Geolocalización de reportes | Extensiones | Media | Baja | #10, #11 | specs/geolocation.md |
| 16 | Cámara en vivo (getUserMedia) | Extensiones | Baja | Media | #11 | specs/live-camera.md |
| 17 | Histórico/seguimiento por inmueble | Extensiones | Media | Media | #4, #14 | specs/building-tracking.md |
| 18 | Backend serverless + envío a autoridades / mapa | Extensiones | Alta | Alta | MVP completo | specs/backend-serverless.md |
| 19 | Apoyo de IA de visión (segunda señal) | Extensiones | Media | Alta | #11, #18 | specs/ai-vision-assist.md |

## Mapa de dependencias
```
#1 scaffold
├─ #2 tokens+fonts ──┐
├─ #3 routing-shell  │
│   ├─ #9 wizard ◀───┼─ #7 checklist-def ─ #8 heuristic
│   │      └─ #10 result ◀── #8
│   └─ #12 home-onboarding
├─ #4 storage ─ #11 photo-capture ─┐
│   └─ #14 history ◀── #10          │
├─ #5 pwa-offline ◀── #2            │
└─ #6 cicd                          │
                                    │
   #13 report-share ◀── #10 + #11 ◀─┘

Fase 2:
#10/#11 ─ #15 geolocation
#11 ─ #16 live-camera
#4/#14 ─ #17 building-tracking
MVP ─ #18 backend-serverless ─ #19 ai-vision-assist
```

## Cómo usar con el toolkit
Por cada feature, cuando sea su turno:
```
/jr-build-spec   → refinar el placeholder en una spec ejecutable
/jr-exe-spec     → implementar con trazabilidad
/jr-verify-spec  → verificar criterios de aceptación
/jr-status       → ver el tablero de specs
```
Orden recomendado de arranque: **#1 → #2 → #3 → #4 → #5 → #6**, luego **#7 → #8 → #9 → #10**, después captura/flujo/reporte (**#11 → #12 → #13 → #14**).

## Decisiones de priorización
- **Fundación primero, pero PWA/offline temprano (#5):** es parte central de la propuesta de valor (funcionar tras el desastre), así que se asegura desde la base, no al final.
- **Dominio antes que UI (#7 → #8 antes del wizard):** el checklist y la heurística son lo crítico y de mayor responsabilidad legal; se construyen y testean primero para no acoplarlos a la interfaz.
- **Resultado (#10) antes que reporte (#13):** primero el valor de seguridad (saber el riesgo); compartir es importante pero secundario.
- **Captura (#11) en paralelo a la rama de dominio:** solo depende del almacenamiento (#4), no del wizard, así que puede avanzar sin bloquear el camino crítico.
- **Historial (#14) al final del MVP:** útil pero no esencial para evaluar el riesgo aquí y ahora.
- **CI/CD (#6) en Fundación:** desplegar continuo desde temprano reduce sorpresas de base path en GitHub Pages.

## Lo que NO está en este roadmap (descartado conscientemente)
- **IA de visión para detectar daños automáticamente:** se eligió checklist+heurística (rápido, offline, defendible). La IA queda como segunda señal opcional en Fase 2 (#19).
- **Cuentas de usuario / login:** innecesario para el MVP; los datos viven en el dispositivo.
- **App nativa iOS/Android:** se prioriza PWA.
- **Dictamen estructural oficial / cálculo de ingeniería:** fuera de alcance del producto (es orientación preliminar).
- **i18n / multi-idioma:** solo español en el MVP.

## Historial
| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0 | 2026-06-27 | jr-roadmap | Roadmap inicial: 19 features (14 MVP + 5 Fase 2), 6 épicas. |
