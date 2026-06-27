# Wizard del checklist (flujo guiado, Zustand)
**Status:** Verified | **Version:** 1.1
**Roadmap:** #9 — Flujo de usuario
**Depends on:** specs/routing-shell.md, specs/checklist-definition.md, specs/heuristic-engine.md
> Implementada y verificada en el autopiloto del MVP (build + tests + smoke E2E). Ver docs/architecture.md y el código en src/.

## Delta v1.1
### Cambia respecto a v1.0
- El paso de datos (nombre y dirección) pasa a ser **totalmente opcional**: se puede avanzar sin llenar nada.
- Si el usuario no ingresa nombre, se genera uno automático legible: `Evaluación DD/MM HH:MM` (helper `autoLabel()`).
### No cambia
- Orden de preguntas, heurística, persistencia ni el resto del flujo.
### Riesgo de regresión
- Bajo. Solo `src/features/checklist/ChecklistPage.tsx` (validación del paso 0 + fallback de nombre).

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.1 | 2026-06-27 | jr-iterate-spec — campos del paso 1 opcionales + nombre automático |
