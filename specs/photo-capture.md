# Captura de foto (input capture) → blob
**Status:** Verified | **Version:** 1.1
**Roadmap:** #11 — Captura & Evidencia
**Depends on:** specs/storage-indexeddb.md
> Implementada y verificada en el autopiloto del MVP (build + tests + smoke E2E). Ver docs/architecture.md y el código en src/.

## Requisitos (actualizados en v1.1)
- **FR-1** 🔄 Modificado en v1.1: el usuario puede **tomar una foto con la cámara** o **subir una
  imagen desde la galería**. Antes solo se ofrecía la captura con cámara (`capture`); ahora se
  acepta también seleccionar un archivo existente. Aplica a **todos** los puntos donde se captura
  foto (captura del checklist y el nuevo análisis fotográfico directo, [[ai-vision-assist]]).
- La imagen sigue convirtiéndose a blob y persistiéndose igual ([[storage-indexeddb]]).

## Delta v1.1
### Cambia respecto a v1.0
- Se permite **subir desde galería** además de tomar con cámara, en toda captura de foto.
### No cambia
- Conversión a blob, persistencia y el resto del flujo de captura.
### Riesgo de regresión
- Bajo. `src/features/capture/PhotoCapture.tsx` (input acepta archivo además de `capture`).

## Affected Files (v1.1 — jr-exe-spec)
| Archivo | Acción | Descripción |
|---|---|---|
| `src/features/capture/PhotoPicker.tsx` | CREATE | Picker con dos vías: cámara (`capture`) y galería (sin `capture`) |
| `src/features/capture/PhotoCapture.tsx` | MODIFY | Usa `PhotoPicker` en lugar del input único con `capture` |

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.1 | 2026-06-28 | jr-iterate-spec — permitir subir desde galería además de cámara |
| 1.1 | 2026-06-28 | jr-exe-spec — implementado (PhotoPicker cámara/galería) y verificado en navegador |
| 1.1 | 2026-06-28 | jr-verify-spec — Verified. Cobertura 100% (cámara + galería + reuso en checklist y análisis directo + blob/persistencia). Gaps: 0. tsc limpio, 10/10 tests |
