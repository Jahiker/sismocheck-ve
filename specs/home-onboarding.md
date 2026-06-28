# Home / inicio + onboarding con disclaimer
**Status:** Verified | **Version:** 1.2
**Roadmap:** #12 — Flujo de usuario
**Depends on:** specs/routing-shell.md, specs/emergency-contacts.md, specs/ai-vision-assist.md
> Implementada y verificada en el autopiloto del MVP (build + tests + smoke E2E). Ver docs/architecture.md y el código en src/.

## Delta v1.1
### Cambia respecto a v1.0
- Se agrega en Home (y en la navegación del shell) un enlace a **/recursos** (Recursos de emergencia).
### No cambia
- Onboarding, disclaimer y CTA de inicio.
### Riesgo de regresión
- Bajo. `src/features/home/HomePage.tsx` y `src/app/Layout.tsx`.

## Requisitos (nuevos/actualizados en v1.2)
- **FR-A** 🔄 Modificado en v1.2: el enlace a **/recursos** gana protagonismo. Se presenta con
  estilo **danger** (rojo del semáforo, `risk-red`) y un **icono de hospital a la izquierda**, tanto
  en Home como en el shell. Sigue abriendo la página `/recursos` ([[emergency-contacts]]).
- **FR-B** ✨ Nuevo en v1.2: botón en Home **"Analizar una foto"** que lleva al **análisis
  fotográfico directo con IA** ([[ai-vision-assist]]), sin pasar por el checklist completo. Solo se
  muestra si la IA está habilitada (`AI_ENABLED` / `VITE_AI_API_URL`); si no, no aparece y el Home
  queda como en v1.1.

## Delta v1.2
### Cambia respecto a v1.1
- Enlace a /recursos con más protagonismo: tipo *danger* (rojo semáforo) + icono de hospital.
- Nuevo botón "Analizar una foto" en Home → entrada directa al análisis con IA (opt-in, gated por
  `AI_ENABLED`).
### No cambia
- Onboarding, disclaimer y CTA principal de iniciar la evaluación (checklist).
### Riesgo de regresión
- Bajo. `src/features/home/HomePage.tsx` y `src/app/Layout.tsx`. El botón de IA es condicional
  (`AI_ENABLED`), así que sin IA configurada el Home no cambia.

## Affected Files (v1.2 — jr-exe-spec)
| Archivo | Acción | Descripción |
|---|---|---|
| `src/components/HospitalIcon.tsx` | CREATE | Icono de hospital (SVG, `currentColor`) |
| `src/features/home/HomePage.tsx` | MODIFY | Enlace /recursos estilo danger + icono; botón "Analizar una foto" (gated `AI_ENABLED`) |
| `src/app/Layout.tsx` | MODIFY | Enlace "Recursos" del shell con acento danger + icono |

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.1 | 2026-06-27 | jr-iterate-spec — enlace a la página de recursos de emergencia |
| 1.2 | 2026-06-28 | jr-iterate-spec — enlace /recursos con estilo danger + icono hospital, y botón de análisis fotográfico directo en Home |
| 1.2 | 2026-06-28 | jr-exe-spec — implementado y verificado en navegador (Home + shell) |
| 1.2 | 2026-06-28 | jr-verify-spec — Verified. Cobertura 100% (FR-A danger+hospital en Home y shell; FR-B botón análisis gated por AI_ENABLED; onboarding/disclaimer/CTA intactos). Gaps: 0. tsc limpio, 10/10 tests |
