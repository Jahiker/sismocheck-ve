# Definición del checklist (config ATC-20) + tipos
**Status:** Verified | **Version:** 1.1
**Roadmap:** #7 — Dominio & Evaluación
**Depends on:** specs/setup-scaffold.md
> Implementada y verificada en el autopiloto del MVP (build + tests + smoke E2E). Ver docs/architecture.md y el código en src/.

## Delta v1.1
### Cambia respecto a v1.0
- Ilustraciones rediseñadas para que se distinga claramente el elemento: **columna de concreto** (esbelta, con estribos/cabillas) vs **pared de carga de bloque** (hiladas) vs **pared divisoria** (liviana), etc.
- Cada gráfico muestra una **etiqueta descriptiva** debajo (`ILLUSTRATION_CAPTION`).
### No cambia
- Preguntas, opciones, severidades ni la heurística.
### Riesgo de regresión
- Bajo. `src/components/Illustration.tsx` (dibujos + captions) y `src/features/checklist/ChecklistPage.tsx` (render del caption).

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.1 | 2026-06-27 | jr-iterate-spec — gráficos más claros + etiqueta por ilustración |
