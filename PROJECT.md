# PROJECT — SismoCheck VE

App web (PWA) para evaluación preliminar de daños estructurales post-sismo en Venezuela.
Checklist guiado (ATC-20 / Protección Civil) + heurística → semáforo de riesgo + reporte compartible.
Siempre con la advertencia de que es un análisis superficial, no un dictamen profesional.

## Toolkit Context
- **Mode:** default
- **Docs language:** Español
- **Docs dir:** docs/
- **Specs dir:** specs/
- **Sketches dir:** docs/sketches/
- **Fixes dir:** specs/fixes/
- **Stack:** React 18 + Vite + TypeScript · Tailwind (tokens JKR Design System) · Zustand · IndexedDB (idb) · vite-plugin-pwa · jsPDF/html-to-image · Vitest/Playwright.
- **Design system:** JKR Design System (solo tokens color/tipo) en `/Users/macbook/Downloads/JKR Design System/colors_and_type.css`; dark-mode-first; semáforo = success/warn/error; fuentes auto-hospedadas para offline.
- **Architecture:** PWA 100% cliente (sin backend en v1), dominio de heurística aislado en TS puro, almacenamiento local en IndexedDB, deploy estático en GitHub Pages; serverless previsto para Fase 2.
- **Conventions:** Componentes PascalCase, hooks useCamelCase, alias `@/`→`src/`, named exports, Conventional Commits, UI en español / código en inglés.

## Documentos clave
- [docs/vision.md](docs/vision.md) — visión del producto (v1.0)
- [docs/architecture.md](docs/architecture.md) — arquitectura técnica (v1.0)
- [docs/progress.md](docs/progress.md) — registro de avances
