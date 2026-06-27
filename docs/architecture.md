# System Architecture — SismoCheck VE
**Status:** Draft | **Version:** 1.0 | **Date:** 2026-06-27 | **Author:** jr-arch | **Based on:** docs/vision.md

## 1. Resumen ejecutivo
PWA **100% del lado del cliente** (sin backend en v1) construida con React + Vite + TypeScript. Toda
la lógica —captura de fotos, checklist guiado basado en ATC-20/Protección Civil, motor de heurística
de riesgo y generación del reporte— corre en el navegador. Los datos se guardan localmente en
IndexedDB (privacidad + offline real) y la app se despliega como sitio estático en GitHub Pages.
La arquitectura está deliberadamente preparada para incorporar un backend serverless en Fase 2 sin
reescribir el núcleo.

## 2. Tipo de sistema
- **Categoría:** Aplicación web móvil-first instalable (PWA).
- **Patrón:** SPA cliente con almacenamiento local; lógica de dominio aislada en un módulo puro
  (motor de heurística) desacoplado de la UI.
- **Justificación:** El contexto post-sismo exige funcionamiento offline y salida rápida. Un cliente
  puro elimina dependencia de red, costos de servidor y complejidad de autenticación, mientras que
  aislar el dominio permite reutilizar la misma lógica cuando se agregue el backend serverless.

## 3. Tech stack

### Frontend
| Decisión | Tecnología | Justificación |
|---|---|---|
| Framework | React 18 | Elegido por el equipo; ecosistema PWA maduro y mucho soporte para cámara, IndexedDB y PDF. |
| Lenguaje | TypeScript | Tipado del modelo de checklist/heurística evita errores en la lógica crítica de riesgo. |
| Build tool | Vite | Arranque y HMR rápidos; integración directa con `vite-plugin-pwa` (Workbox). |
| PWA / offline | vite-plugin-pwa (Workbox) | Genera service worker, manifest y precache automáticamente; cumple el requisito de PWA instalable offline. |
| Estilos | Tailwind CSS + tokens JKR | Desarrollo rápido y mobile-first; el `tailwind.config` consume los tokens del **JKR Design System** (colores, tipografía, espaciado, radios) para dar identidad sin diseñar desde cero. |
| Design System | JKR Design System (solo tokens) | Adoptamos paleta y tipografía de `JKR Design System/colors_and_type.css`; los componentes se construyen a medida para ir más rápido. |
| Estado | Zustand (con persist) | Store mínimo para el flujo del wizard y persistencia; mucho más simple que Redux para esta escala. |
| Ruteo | React Router (HashRouter) | HashRouter evita los 404 de SPA en GitHub Pages sin hacks de `404.html`. |
| Captura de foto | `<input type="file" accept="image/*" capture="environment">` | Abre la cámara trasera en móvil con cero código y máxima compatibilidad; `getUserMedia` (preview en vivo) queda como mejora. |
| Almacenamiento | IndexedDB vía `idb` | Las fotos (blobs) no caben en localStorage; IndexedDB guarda evaluaciones e imágenes offline. |
| Reporte | `jsPDF` + `html-to-image` | Renderiza la tarjeta de resultado a imagen y arma el PDF; ligero y 100% cliente. |
| Compartir | Web Share API (`navigator.share`) | Comparte el reporte (incl. archivos) a WhatsApp en móvil; fallback a descarga. |

### Design System — JKR (solo tokens)
Fuente: `/Users/macbook/Downloads/JKR Design System/colors_and_type.css`. Alcance acordado: **solo tokens** (color y tipografía), construyendo los componentes a medida. Lineamientos al integrarlo:

- **Tema:** JKR es **dark-mode-first** (canvas `--ink-0 #0A0A0B`, texto `--bone-0 #FAFAF7`). Se adopta el tema oscuro como base (además ahorra batería en OLED, relevante cuando hay cortes de energía post-sismo).
- **Semáforo de riesgo → tokens semánticos JKR:** Verde = `--success #4ADE80`, Amarillo = `--warn #FACC15`, Rojo = `--error #F87171`. Esto unifica el indicador crítico con la paleta del sistema.
- **Acento:** lima eléctrico `--accent #D5FF40` reservado para acciones/branding (no para el estado de riesgo, para no competir con el semáforo).
- **Tipografía:** `Geist` (sans), `Geist Mono` (datos/meta), `Instrument Serif` (editorial), `BSBlack` (display de marca, uso puntual).
- **⚠️ Fuentes offline:** el CSS de JKR importa Geist desde Google Fonts (CDN). Como la app debe funcionar **offline**, las fuentes web se **auto-hospedan** en `public/fonts` (BSBlack ya viene como woff/woff2 en el design system) y se precachean con el service worker — no se dejan como import de CDN.
- **Accesibilidad/emergencia:** garantizar contraste AA, áreas táctiles grandes y tamaños legibles a la intemperie/estrés; el dominio (decidir evacuar) exige máxima claridad por encima de lo editorial.

### Backend
| Decisión | Tecnología | Justificación |
|---|---|---|
| Backend v1 | Ninguno (100% cliente) | Por la premura y para garantizar offline/privacidad; no hay datos que sincronizar en el MVP. |
| Backend Fase 2 | Serverless (a definir: Vercel/Netlify Functions o Supabase) | Solo cuando se requiera envío a autoridades/mapa agregado; el dominio aislado permite añadirlo sin reescribir. |
| API style (futuro) | REST/JSON | Suficiente y simple para el envío de reportes. |
| Auth (futuro) | A definir (anónimo o por rol PC) | No aplica en v1; sin cuentas ni login. |

### Base de datos
| Decisión | Tecnología | Justificación |
|---|---|---|
| Motor (v1) | IndexedDB (navegador) | Persistencia local de evaluaciones y fotos, offline. |
| Capa de acceso | `idb` (wrapper de IndexedDB) | API basada en promesas, mínima y tipable. |
| Migraciones | Versionado de schema de IndexedDB (`onupgradeneeded`) | Controla cambios de estructura entre versiones de la app. |
| BD Fase 2 | A definir (Postgres/Supabase) | Solo si se centraliza el envío de reportes. |

### Infraestructura
| Decisión | Tecnología | Justificación |
|---|---|---|
| Hosting | GitHub Pages | Estático, gratuito y con HTTPS (requisito de cámara + PWA). |
| Base path | Vite `base: '/<repo>/'` | GitHub Pages sirve bajo subruta del repositorio; debe configurarse para que assets y SW resuelvan. |
| Contenedores | No aplica | Sitio estático; sin contenedores en v1. |
| CI/CD | GitHub Actions → deploy a Pages | Build en push a `main` y publicación automática. |

### Testing
| Nivel | Herramienta | Alcance |
|---|---|---|
| Unit | Vitest | **Prioridad alta:** motor de heurística (mapeo respuestas → score → semáforo, casos conservadores y límites). |
| Integración | React Testing Library | Flujo del wizard del checklist y render del resultado/disclaimer. |
| E2E | Playwright | Smoke del camino feliz: iniciar → responder checklist → ver semáforo → generar reporte. |

## 4. Arquitectura del sistema

### Diagrama de alto nivel
```
┌─────────────────────────────────────────────────────────────┐
│                     Navegador (móvil/desktop)                │
│                                                              │
│  ┌────────────┐   ┌──────────────┐   ┌────────────────────┐  │
│  │   UI React │──▶│  Store (Zust)│──▶│  Motor heurística  │  │
│  │  (wizard)  │   │  estado eval │   │  (TS puro, ATC-20) │  │
│  └─────┬──────┘   └──────┬───────┘   └─────────┬──────────┘  │
│        │                 │                     │             │
│        ▼                 ▼                     ▼             │
│  ┌──────────┐     ┌────────────┐       ┌───────────────┐     │
│  │ Cámara   │     │ IndexedDB  │       │ Reporte       │     │
│  │ (input   │     │ (idb):     │       │ (jsPDF +      │     │
│  │ capture) │     │ evals+fotos│       │ html-to-image)│     │
│  └──────────┘     └────────────┘       └──────┬────────┘     │
│                                               │              │
│        ┌──────────────────────────────────────▼──────────┐  │
│        │ Service Worker (Workbox) — precache / offline     │  │
│        └───────────────────────────────────────────────────┘ │
│                                               │              │
│                                          Web Share API ──────┼──▶ WhatsApp
└──────────────────────────────────────────────┬──────────────┘
                                                │ (estático, HTTPS)
                                          GitHub Pages
```

### Módulos principales
| Módulo | Responsabilidad | Tecnología |
|---|---|---|
| `domain/assessment` | Tipos del modelo y reglas del checklist (config ATC-20) | TypeScript puro |
| `domain/heuristic` | Calcular score y semáforo a partir de respuestas (conservador) | TypeScript puro |
| `features/capture` | Captura de foto y preview | React + input capture |
| `features/checklist` | Wizard guiado paso a paso | React + Zustand |
| `features/result` | Semáforo, recomendaciones y disclaimer permanente | React |
| `features/report` | Generar PDF/imagen y compartir | jsPDF + html-to-image + Web Share |
| `features/history` | Listado de evaluaciones previas | React + idb |
| `services/storage` | Acceso a IndexedDB (CRUD evaluaciones/fotos) | idb |
| `app/pwa` | Service worker, manifest, offline | vite-plugin-pwa |

### Flujo de datos principal
1. El usuario inicia una evaluación → se crea un `Assessment` en el store.
2. Captura una o más fotos → se guardan como blobs en IndexedDB y se referencian en el assessment.
3. Responde el checklist guiado → cada respuesta actualiza el estado en el store.
4. Al finalizar, el **motor de heurística** (puro) recibe las respuestas y devuelve `{ score, riskLevel, recommendations }`.
5. Se persiste el `Assessment` completo en IndexedDB y se navega al resultado (semáforo + disclaimer).
6. El usuario genera el reporte (imagen/PDF) y lo comparte vía Web Share API o lo descarga.

## 5. Estructura de directorios
```
sismocheck-ve/
├─ public/
│  ├─ icons/                 # íconos PWA (maskable)
│  └─ manifest.webmanifest
├─ src/
│  ├─ app/                   # bootstrap, router, layout, registro PWA
│  ├─ domain/
│  │  ├─ assessment/         # tipos + definición del checklist (config ATC-20)
│  │  └─ heuristic/          # motor de riesgo puro (+ tests)
│  ├─ features/
│  │  ├─ capture/            # captura de foto
│  │  ├─ checklist/          # wizard del checklist
│  │  ├─ result/             # semáforo + recomendaciones + disclaimer
│  │  ├─ report/             # generación y compartir reporte
│  │  └─ history/            # evaluaciones guardadas
│  ├─ services/
│  │  └─ storage/            # capa IndexedDB (idb)
│  ├─ store/                 # stores Zustand
│  ├─ components/            # UI compartida (Button, Card, RiskBadge...)
│  └─ styles/                # Tailwind config/entrypoints
├─ tests/e2e/                # Playwright
├─ .github/workflows/        # CI/CD a GitHub Pages
└─ vite.config.ts            # incluye base path + vite-plugin-pwa
```

## 6. Modelo de datos inicial (MVP — IndexedDB)

### Assessment
| Campo | Tipo | Descripción | Restricciones |
|---|---|---|---|
| id | string (uuid) | Identificador de la evaluación | PK |
| createdAt | number (epoch ms) | Fecha de creación | requerido |
| buildingLabel | string | Alias/nombre del inmueble | requerido |
| address | string | Dirección (texto libre) | opcional |
| answers | ChecklistAnswer[] | Respuestas del checklist | requerido |
| photoIds | string[] | Referencias a fotos | opcional |
| score | number | Puntaje calculado | derivado |
| riskLevel | 'green' \| 'yellow' \| 'red' | Semáforo de riesgo | derivado |
| methodologyVersion | string | Versión de la guía/heurística usada | requerido |

### ChecklistAnswer
| Campo | Tipo | Descripción | Restricciones |
|---|---|---|---|
| questionId | string | Pregunta del checklist | requerido |
| optionId | string | Opción elegida | requerido |
| severity | number | Severidad asociada a la opción | 0..N |

### Photo
| Campo | Tipo | Descripción | Restricciones |
|---|---|---|---|
| id | string (uuid) | Identificador de la foto | PK |
| assessmentId | string | Evaluación asociada | FK |
| blob | Blob | Imagen capturada | requerido |
| caption | string | Nota/qué muestra | opcional |
| questionId | string | Pregunta relacionada | opcional |
| createdAt | number | Fecha de captura | requerido |

### ChecklistDefinition (config estática, no persistida por evaluación)
Define preguntas, ayuda, categoría y opciones con su `severity`. Es la traducción operativa de la
metodología ATC-20/Protección Civil y la fuente del cálculo de riesgo.

**Relaciones:** `Assessment 1—N Photo` (vía `assessmentId`/`photoIds`); `Assessment 1—N ChecklistAnswer` (embebido).

## 7. Decisiones técnicas fundamentales

**D1 — Cliente puro sin backend en v1**
- *Contexto:* Emergencia, conectividad inestable, salida urgente, sin datos que centralizar aún.
- *Alternativas:* Backend serverless desde el inicio; BaaS (Supabase).
- *Justificación:* Offline real, cero costos, privacidad, máxima velocidad de entrega.
- *Consecuencias:* No hay sincronización ni mapa agregado en v1; se difiere a Fase 2 con dominio ya aislado.

**D2 — Dominio (heurística) como módulo TS puro y testeado**
- *Contexto:* La lógica de riesgo es lo más crítico y lo de mayor responsabilidad legal.
- *Alternativas:* Mezclar la lógica dentro de componentes React.
- *Justificación:* Permite tests unitarios exhaustivos, revisión por un experto y reutilización en el futuro backend.
- *Consecuencias:* Disciplina para no acoplar UI ↔ dominio.

**D3 — Heurística conservadora (la severidad máxima domina)**
- *Contexto:* Un falso negativo (decir "seguro" algo inseguro) puede costar vidas.
- *Alternativas:* Promedio ponderado simple.
- *Justificación:* Ante señales graves, el resultado escala a Rojo aunque otras respuestas sean benignas.
- *Consecuencias:* Mayor tasa de Amarillo/Rojo (más derivaciones a inspección), aceptable y deseable en este dominio.

**D4 — IndexedDB para datos y fotos**
- *Contexto:* Se guardan imágenes (blobs) y evaluaciones offline.
- *Alternativas:* localStorage (insuficiente para blobs), backend.
- *Justificación:* Único almacenamiento cliente adecuado para binarios y volumen.
- *Consecuencias:* Capa `services/storage` con versionado de schema.

**D5 — HashRouter + base path para GitHub Pages**
- *Contexto:* GitHub Pages no maneja rutas SPA ni sirve en la raíz del dominio.
- *Alternativas:* BrowserRouter con `404.html` de respaldo.
- *Justificación:* HashRouter elimina los 404 sin hacks; `base` resuelve assets/SW bajo subruta.
- *Consecuencias:* URLs con `#`; aceptable para el MVP.

**D6 — Captura con `input capture` en lugar de `getUserMedia`**
- *Contexto:* Se necesita foto, no streaming.
- *Alternativas:* `getUserMedia` con preview en vivo.
- *Justificación:* Cero fricción y máxima compatibilidad móvil para salir rápido.
- *Consecuencias:* Sin preview en vivo; queda como mejora futura.

**D7 — JKR Design System solo como tokens + fuentes auto-hospedadas**
- *Contexto:* Existe el JKR Design System; el equipo pidió usar solo su identidad (color/tipo) para acelerar.
- *Alternativas:* Adopción completa de componentes; diseñar identidad desde cero.
- *Justificación:* Tomar tokens da consistencia visual sin frenar el MVP; sus semánticos `success/warn/error` calzan con el semáforo. Las fuentes se auto-hospedan para no romper el requisito offline (JKR las trae por CDN).
- *Consecuencias:* Componentes a medida (no se reutiliza la librería JKR completa); paso de build que copia/precachea fuentes locales.

## 8. Convenciones del proyecto
- **Naming:** Componentes `PascalCase`; hooks `useCamelCase`; archivos de componente `PascalCase.tsx`; módulos de dominio/utilidades `camelCase.ts`. Variables descriptivas y completas (sin abreviaturas de una letra).
- **Imports:** Alias `@/` a `src/`; ordenar externos → internos.
- **Exports:** Preferir named exports; default solo para componentes de página.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).
- **Branches:** `main` (deploy), `feat/*`, `fix/*`.
- **Idioma:** UI y textos en español; código y nombres en inglés.

## 9. Seguridad
- **Auth:** No aplica en v1 (sin cuentas).
- **Autorización:** No aplica en v1.
- **Datos sensibles:** Las fotos y direcciones quedan **solo en el dispositivo** (IndexedDB); no se transmiten. Esto debe comunicarse al usuario. Incluir opción de borrar evaluaciones.
- **Disclaimer:** Texto legal de "análisis superficial, no sustituye inspección profesional" visible en el resultado y en el reporte exportado.
- **Variables de entorno:** No requeridas en v1 (sin secretos en cliente). Para Fase 2 (serverless), los secretos vivirán en el backend, nunca en el bundle.

## 10. Deuda técnica consciente desde el inicio
| Simplificación MVP | Cuándo revisar |
|---|---|
| Sin backend ni sincronización | Fase 2 (envío a autoridades / mapa agregado). |
| Captura sin preview en vivo (`input capture`) | Cuando se requiera anotar/recortar la foto en vivo. |
| Heurística con config inicial pendiente de validación experta | Antes de publicar: validar criterios con ingeniero/PC. |
| Solo español, textos hardcoded | Si se requiere otro idioma/región. |
| JKR solo como tokens (componentes a medida) | Si más adelante conviene adoptar la librería de componentes JKR completa. |
| HashRouter (URLs con `#`) | Si se migra a hosting con soporte SPA y se quiere SEO/URLs limpias. |

## 11. Preguntas pendientes
- Fuente normativa exacta y validador técnico/legal de la heurística (heredada de la visión).
- Texto definitivo del disclaimer legal.
- Nombre del repositorio (define el `base` de Vite/GitHub Pages).

## Historial
| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0 | 2026-06-27 | jr-arch | Arquitectura inicial: PWA React+Vite+TS, 100% cliente, IndexedDB, GitHub Pages. |
